"use server";

import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/settings";
import { getSession } from "@/lib/auth";
import { computeTotals, computeDiscount } from "@/lib/pricing";
import { resolveZone, getZones, pickupZone, methodAllowedInZone } from "@/lib/zones";
import { checkCityForPostal, normalizePostalCode } from "@/lib/address-check";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { sendOrderAwaitingPayment, sendAdminOrderNotice, type OrderEmailItem } from "@/lib/email";
import { generateOrderNumber, formatMoney } from "@/lib/utils";
import { t } from "@/lib/i18n-content";
import { offlineOrdersAllowed, siteUrl } from "@/lib/env";
import { rateLimitBoth, rateLimitByIp, rateLimitMessage } from "@/lib/rate-limit";
import { cookies } from "next/headers";
import { HIDDEN_PRODUCT_SLUGS, CUSTOM_BUILDER_ENABLED } from "@/lib/features";
import {
  reserveDiscount,
  releaseDiscount,
  customerRedemptions,
  FIRST_ORDER_CODES,
  hasPriorOrder,
} from "@/lib/discounts";
import { signOrderToken } from "@/lib/tokens";
import { parseStoreDate, storeYmd, addStoreDays } from "@/lib/dates";
import {
  LOCAL_METHODS,
  bookedLocalDeliveries,
  bouquetProductIds,
  earliestScheduledDay,
  earliestShippedDay,
  firstOpenDay,
  isFull,
  isClosed,
  sameDayBlocker,
  earliestPickupDay,
  heldPendingWhere,
  PENDING_HOLD_MINUTES,
  type DeliveryCapacity,
} from "@/lib/delivery-schedule";
import { MAX_ORDER_ITEMS, LARGE_ORDER_ITEMS, sizeLeadDays } from "@/lib/order-limits";
import { cancelOrder } from "@/lib/actions/orders";
import type { DeliveryMethod, DiscountCode, DeliveryZone } from "@prisma/client";
import { z } from "zod";

/**
 * The unpaid checkouts this browser started, so a new attempt can close them.
 * Each one holds a delivery slot and stock for 45 minutes, so a customer who
 * came back from the payment page twice used to hold three of a weekday's four
 * slots. Matching by the email typed in instead would let anyone who knows an
 * address cancel that person's checkout mid-payment; order ids in an httpOnly
 * cookie can only come from the browser that created them.
 */
const CHECKOUT_COOKIE = "velvea_checkouts";

async function ownCheckoutIds(): Promise<string[]> {
  const raw = (await cookies()).get(CHECKOUT_COOKIE)?.value ?? "";
  return raw.split(".").filter((id) => /^[a-z0-9]{20,40}$/.test(id)).slice(-5);
}

async function rememberCheckout(orderId: string) {
  const ids = [...(await ownCheckoutIds()), orderId].slice(-5);
  (await cookies()).set(CHECKOUT_COOKIE, ids.join("."), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24,
  });
}

/** Close this customer's earlier unpaid checkouts: this browser's, or their account's. */
async function supersedePendingCheckouts(userId?: string | null) {
  const ids = await ownCheckoutIds();
  if (!ids.length && !userId) return;
  const open = await prisma.order.findMany({
    where: {
      status: "PENDING",
      OR: [...(ids.length ? [{ id: { in: ids } }] : []), ...(userId ? [{ userId }] : [])],
      // One held for review after a payment problem has been charged already.
      timeline: { none: { label: "Payment amount mismatch" } },
    },
    select: { id: true },
  });
  for (const o of open) {
    // Expires the Stripe session and releases the reserved redemption. If that
    // session completed a moment ago, markOrderPaid sees the cancellation and
    // alerts the owner rather than losing the payment.
    await cancelOrder(o.id, { reason: "Replaced by a newer checkout" });
  }
}

// Everything typed is trimmed before it is measured: a space left behind by a
// phone keyboard or by autofill must not fail a field the customer filled in.
const addressSchema = z.object({
  fullName: z.string().trim().min(1).max(120),
  line1: z.string().trim().min(1).max(160),
  line2: z.string().trim().max(160).optional().default(""),
  city: z.string().trim().min(1).max(80),
  // Only a hint: delivery reads the province off the postal code, and pickup
  // sends the studio's own from settings, which may be spelt out in full.
  province: z.string().trim().max(40).optional().default("ON"),
  // Its shape is judged below, where the customer can be told what is wrong.
  postalCode: z.string().trim().max(20),
  country: z.string().max(2).default("CA"),
  phone: z.string().trim().max(40).optional().default(""),
});

/**
 * The custom-basket payload used to be `z.any()`, which meant the shape the
 * pricing code assumed was never actually checked.
 */
const customConfigSchema = z.object({
  containerId: z.string().min(1),
  // One entry per unit — the builder pushes the same id once per quantity.
  itemIds: z.array(z.string().min(1)).max(60).default([]),
  note: z.string().max(300).optional().default(""),
});

// The bag lives in the browser's storage as JSON, where an empty value can come
// back as null rather than missing, so every optional field accepts both. A
// null used to fail the whole order with "complete all required fields".
const itemSchema = z.object({
  productId: z.string().nullish(),
  variantId: z.string().nullish(),
  slug: z.string().nullish(),
  name: z.string().max(300),
  unitPriceCents: z.number().int().nonnegative(),
  quantity: z.number().int().min(1).max(99),
  isCustom: z.boolean().nullish(),
  customConfig: z.unknown().optional(),
  // Only shown back for a custom basket, so an odd value is dropped, not refused.
  image: z.string().max(1000).nullish().catch(undefined),
  /** Per-basket message card. Falls back to the order-level message. */
  giftMessage: z.string().max(300).nullish(),
  /** Upgrade to a full-size store greeting card; the fee is re-read from settings. */
  premiumCard: z.boolean().nullish(),
  /** The fee the cart showed, so a change is surfaced rather than silently charged. */
  cardFeeCents: z.number().int().nonnegative().nullish(),
});

const checkoutSchema = z.object({
  email: z.string().trim().max(200).pipe(z.email()),
  phone: z.string().trim().max(40).optional().default(""),
  deliveryMethod: z.enum(["SHIPPING", "LOCAL_SAMEDAY", "LOCAL_STANDARD", "PICKUP"]),
  shipping: addressSchema,
  giftMessage: z.string().trim().max(500).optional().default(""),
  deliveryDate: z.string().trim().max(10).optional().default(""),
  deliveryNotes: z.string().trim().max(500).optional().default(""),
  discountCode: z.string().trim().max(40).optional().default(""),
  locale: z.enum(["en", "fr"]).optional().default("en"),
  items: z.array(itemSchema).min(1).max(40),
  /** Honeypot — a real browser leaves it empty; bots fill every field. */
  company: z.string().max(200).optional().default(""),
});

export type CheckoutInput = z.input<typeof checkoutSchema>;

/**
 * Something the customer saw that no longer holds. These are surfaced
 * individually rather than silently corrected, so the total on screen is never
 * quietly different from the total charged.
 */
export type CartChange = {
  kind:
    | "unavailable"
    | "variant-gone"
    | "price-changed"
    | "out-of-stock"
    | "delivery-area"
    | "not-shippable"
    | "delivery-date"
    | "builder-unavailable"
    | "builder-capacity"
    | "discount";
  /** What it concerns — a product name, or the delivery method. */
  subject: string;
  message: string;
};

type LineItem = {
  productId: string | null;
  variantId: string | null;
  slug: string | null;
  name: string;
  variantLabel: string | null;
  imageUrl: string | null;
  unitPriceCents: number;
  quantity: number;
  isCustom: boolean;
  customConfig: unknown;
  /** Localized add-on names, for emails and the admin order view. */
  customItems: string[];
  giftMessage: string | null;
  /** Per-unit fee for the store greeting card upgrade; 0 for the free card. */
  cardFeeCents: number;
  leadTimeDays: number;
  /** False for baskets that cannot be handed to a carrier. */
  shippable: boolean;
};

type ResolveOutcome =
  | { ok: true; lines: LineItem[] }
  | { ok: false; changes: CartChange[] };

const fr = (locale: string) => locale === "fr";
const say = (locale: string, en: string, frText: string) => (fr(locale) ? frText : en);

// ---------------------------------------------------------------------------
// Line resolution
// ---------------------------------------------------------------------------

async function resolveCustomLine(
  item: z.infer<typeof itemSchema>,
  locale: string,
  changes: CartChange[]
): Promise<LineItem | null> {
  // Paused builder: a cart saved before the switch must not still be orderable.
  // The nav and the /custom route are gone, but localStorage carts outlive both.
  if (!CUSTOM_BUILDER_ENABLED) {
    changes.push({
      kind: "builder-unavailable",
      subject: say(locale, "Custom Basket", "Panier personnalisé"),
      message: say(
        locale,
        "Build-your-own baskets are unavailable right now. Please choose from our ready baskets.",
        "Les paniers personnalisés ne sont pas disponibles pour le moment. Veuillez choisir parmi nos paniers prêts."
      ),
    });
    return null;
  }

  const parsed = customConfigSchema.safeParse(item.customConfig);
  if (!parsed.success) {
    changes.push({
      kind: "builder-unavailable",
      subject: say(locale, "Custom Basket", "Panier personnalisé"),
      message: say(
        locale,
        "Your custom basket could not be read. Please build it again.",
        "Votre panier personnalisé n'a pas pu être lu. Veuillez le reconstruire."
      ),
    });
    return null;
  }
  const cfg = parsed.data;

  // Count occurrences: `findMany({ id: { in } })` de-duplicates, so picking the
  // same add-on three times used to be charged once.
  const counts = new Map<string, number>();
  for (const id of cfg.itemIds) counts.set(id, (counts.get(id) ?? 0) + 1);
  const uniqueIds = [...counts.keys()];

  const [container, addons] = await Promise.all([
    prisma.builderContainer.findUnique({ where: { id: cfg.containerId } }),
    uniqueIds.length
      ? prisma.builderItem.findMany({ where: { id: { in: uniqueIds } } })
      : Promise.resolve([]),
  ]);

  const label = say(locale, "Custom Basket", "Panier personnalisé");

  if (!container || !container.active) {
    changes.push({
      kind: "builder-unavailable",
      subject: label,
      message: say(
        locale,
        "The basket style you chose is no longer available.",
        "Le contenant choisi n'est plus disponible."
      ),
    });
    return null;
  }

  const missing = uniqueIds.filter((id) => !addons.some((a) => a.id === id && a.active));
  if (missing.length) {
    changes.push({
      kind: "builder-unavailable",
      subject: label,
      message: say(
        locale,
        `${missing.length} add-on${missing.length > 1 ? "s are" : " is"} no longer available. Please review your basket.`,
        `${missing.length} article${missing.length > 1 ? "s ne sont" : " n'est"} plus disponible. Veuillez revoir votre panier.`
      ),
    });
    return null;
  }

  const totalAddons = [...counts.values()].reduce((s, n) => s + n, 0);
  if (totalAddons > container.capacity) {
    changes.push({
      kind: "builder-capacity",
      subject: label,
      message: say(
        locale,
        `That basket holds ${container.capacity} items; yours has ${totalAddons}.`,
        `Ce panier contient ${container.capacity} articles; le vôtre en a ${totalAddons}.`
      ),
    });
    return null;
  }

  const snapshotItems = addons.map((a) => ({
    itemId: a.id,
    name: t(a.name, locale),
    qty: counts.get(a.id) ?? 0,
    unitPriceCents: a.priceCents,
  }));

  const unitPriceCents =
    container.priceCents +
    snapshotItems.reduce((s, i) => s + i.unitPriceCents * i.qty, 0);

  if (unitPriceCents <= 0) {
    changes.push({
      kind: "builder-unavailable",
      subject: label,
      message: say(locale, "Your custom basket is empty.", "Votre panier personnalisé est vide."),
    });
    return null;
  }

  const customItems = snapshotItems.map((i) => (i.qty > 1 ? `${i.name} × ${i.qty}` : i.name));

  return {
    productId: null,
    variantId: null,
    slug: null,
    name: label,
    variantLabel: t(container.name, locale),
    imageUrl: item.image ?? null,
    unitPriceCents,
    quantity: item.quantity,
    isCustom: true,
    customConfig: {
      containerId: container.id,
      containerName: t(container.name, locale),
      containerPriceCents: container.priceCents,
      items: snapshotItems,
      note: cfg.note,
    },
    customItems,
    giftMessage: item.giftMessage?.trim() || null,
    // The builder has no card upgrade yet; its own note is written on the free card.
    cardFeeCents: 0,
    leadTimeDays: 2,
    // A basket travels only as well as its least robust contents. This used to
    // be hardcoded true, so a custom basket of fresh flowers and cheese would
    // have been handed to a courier.
    shippable: addons.every((a) => a.shippable),
  };
}

async function resolveLineItems(
  items: z.infer<typeof itemSchema>[],
  locale: string,
  premiumCardFeeCents: number
): Promise<ResolveOutcome> {
  const lines: LineItem[] = [];
  const changes: CartChange[] = [];
  // Stock is per product, but one product can sit on several lines (a card
  // message each, or different variants), so lines are checked against the
  // product's total in the bag rather than one at a time.
  const wantedByProduct = new Map<string, number>();
  for (const item of items) {
    if (!item.isCustom && item.productId) {
      wantedByProduct.set(item.productId, (wantedByProduct.get(item.productId) ?? 0) + item.quantity);
    }
  }
  // Stock only goes down when an order is paid, and a payment page stays open
  // for 40 minutes, so two shoppers could both pay for the last basket. Open
  // checkouts count against stock the way they count against delivery slots.
  // This customer's own earlier checkouts were closed before we got here.
  const heldByProduct = new Map<string, number>();
  if (wantedByProduct.size) {
    const held = await prisma.orderItem.groupBy({
      by: ["productId"],
      where: { productId: { in: [...wantedByProduct.keys()] }, order: heldPendingWhere() },
      _sum: { quantity: true },
    });
    for (const h of held) if (h.productId) heldByProduct.set(h.productId, h._sum.quantity ?? 0);
  }

  for (const item of items) {
    if (item.isCustom) {
      const line = await resolveCustomLine(item, locale, changes);
      if (line) lines.push(line);
      continue;
    }

    if (!item.productId) {
      changes.push({
        kind: "unavailable",
        subject: item.name,
        message: say(locale, "This item is no longer available.", "Cet article n'est plus disponible."),
      });
      continue;
    }

    const product = await prisma.product.findUnique({
      where: { id: item.productId },
      include: { images: { orderBy: { position: "asc" }, take: 1 }, variants: true },
    });

    if (!product || product.status !== "ACTIVE" || HIDDEN_PRODUCT_SLUGS.includes(product.slug)) {
      changes.push({
        kind: "unavailable",
        subject: item.name,
        message: say(locale, "This item is no longer available.", "Cet article n'est plus disponible."),
      });
      continue;
    }

    const name = t(product.name, locale);

    let unitPriceCents = product.priceCents;
    let variantLabel: string | null = null;
    let variantId: string | null = null;

    // A product with sizes must be bought in one of them. A cart line without a
    // size, from a hand-edited bag or one saved before the sizes existed, used
    // to be charged the base price and skipped the sizes' sold-out flags.
    if (!item.variantId && product.variants.length > 0) {
      changes.push({
        kind: "variant-gone",
        subject: name,
        message: say(locale, "Please choose a size for this basket.", "Veuillez choisir une taille pour ce panier."),
      });
      continue;
    }

    if (item.variantId) {
      const variant = product.variants.find((v) => v.id === item.variantId);
      if (!variant) {
        // Saving a product used to delete and recreate every variant, so a cart
        // holding the old id silently fell back to the base price.
        changes.push({
          kind: "variant-gone",
          subject: name,
          message: say(
            locale,
            "The option you chose has changed. Please pick it again.",
            "L'option choisie a changé. Veuillez la sélectionner à nouveau."
          ),
        });
        continue;
      }
      if (!variant.inStock) {
        changes.push({
          kind: "out-of-stock",
          subject: `${name} (${t(variant.label, locale)})`,
          message: say(locale, "This option is sold out.", "Cette option est épuisée."),
        });
        continue;
      }
      unitPriceCents = variant.priceCents;
      variantLabel = t(variant.label, locale);
      variantId = variant.id;
    }

    // The server price always wins, but a difference from what the cart showed
    // is surfaced rather than silently charged: the total on screen must never
    // quietly differ from the total on the card.
    if (!item.isCustom && item.unitPriceCents !== unitPriceCents) {
      changes.push({
        kind: "price-changed",
        subject: name,
        message: say(
          locale,
          `The price has changed to ${formatMoney(unitPriceCents)} since you added it. Please review your bag.`,
          `Le prix est passé à ${formatMoney(unitPriceCents, "fr-CA")} depuis l'ajout au sac. Veuillez vérifier votre sac.`
        ),
      });
      continue;
    }

    // The card fee follows the same rule as the price: settings win, but a
    // difference from what the cart showed is surfaced, never silently charged.
    const cardFeeCents = item.premiumCard ? premiumCardFeeCents : 0;
    if (item.premiumCard && (item.cardFeeCents ?? 0) !== cardFeeCents) {
      changes.push({
        kind: "price-changed",
        subject: name,
        message: say(
          locale,
          `The greeting card fee has changed to ${formatMoney(cardFeeCents)} since you added it. Please review your bag.`,
          `Les frais de carte de vœux sont passés à ${formatMoney(cardFeeCents, "fr-CA")} depuis l'ajout au sac. Veuillez vérifier votre sac.`
        ),
      });
      continue;
    }

    const available =
      product.inventory === null ? null : product.inventory - (heldByProduct.get(product.id) ?? 0);
    if (available !== null && available < (wantedByProduct.get(product.id) ?? item.quantity)) {
      changes.push({
        kind: "out-of-stock",
        subject: name,
        message:
          available <= 0
            ? say(locale, "This basket is sold out.", "Ce panier est épuisé.")
            : say(
                locale,
                `Only ${available} left. Please reduce the quantity.`,
                `Il n'en reste que ${available}. Veuillez réduire la quantité.`
              ),
      });
      continue;
    }

    lines.push({
      productId: product.id,
      variantId,
      slug: product.slug,
      name,
      variantLabel,
      imageUrl: product.images[0]?.url ?? null,
      unitPriceCents,
      quantity: item.quantity,
      isCustom: false,
      customConfig: null,
      customItems: [],
      giftMessage: item.giftMessage?.trim() || null,
      cardFeeCents,
      leadTimeDays: product.leadTimeDays,
      shippable: product.shippable,
    });
  }

  if (changes.length) return { ok: false, changes };
  return { ok: true, lines };
}

// ---------------------------------------------------------------------------
// Delivery validation
// ---------------------------------------------------------------------------

/**
 * Delivery rules for a resolved zone.
 *
 * Eligibility is no longer a city-name lookup. The zone was already resolved
 * from the postal code, so this only has to police what that zone permits:
 * the method, the cutoff, how soon we can realistically be there, and whether
 * that day still has room on our own route.
 *
 * Returns the date the order is booked for. A local order always gets one,
 * even when the customer left the field blank, because an undated order would
 * be invisible to the daily capacity count.
 */
function validateDelivery({
  zone,
  method,
  deliveryDate,
  leadTimeDays,
  largeOrder = false,
  hasBouquet,
  handoffCutoff,
  booked,
  capacity,
  locale,
}: {
  zone: DeliveryZone;
  method: DeliveryMethod;
  deliveryDate: string;
  leadTimeDays: number;
  /** Enough baskets that the order size alone sets the preparation time. */
  largeOrder?: boolean;
  hasBouquet: boolean;
  handoffCutoff: string;
  booked: Map<string, number>;
  capacity: DeliveryCapacity;
  locale: string;
}): { changes: CartChange[]; date: string } {
  const changes: CartChange[] = [];
  const done = (date = deliveryDate) => ({ changes, date });
  const dateSubject = say(locale, "Delivery date", "Date de livraison");
  const fullyBooked = say(
    locale,
    "Local delivery is fully booked for now. Please contact us or choose pickup.",
    "La livraison locale est complète pour le moment. Veuillez nous contacter ou choisir le ramassage."
  );

  if (!methodAllowedInZone(zone, method)) {
    changes.push({
      kind: "delivery-area",
      subject: say(locale, "Delivery method", "Mode de livraison"),
      message: say(
        locale,
        `${t(zone.name, "en")} isn't served by that delivery method. Please choose another option.`,
        `${t(zone.name, "fr")} n'est pas desservi par ce mode de livraison. Veuillez choisir une autre option.`
      ),
    });
    return done();
  }

  const today = storeYmd();

  // Collection happens at the studio, so there is no travel to plan for.
  if (method === "PICKUP") {
    const pickupSubject = say(locale, "Pickup date", "Date de ramassage");
    if (deliveryDate && !parseStoreDate(deliveryDate)) {
      changes.push({
        kind: "delivery-date",
        subject: pickupSubject,
        message: say(locale, "That date isn't valid.", "Cette date n'est pas valide."),
      });
      return done();
    }
    if (deliveryDate && deliveryDate < today) {
      changes.push({
        kind: "delivery-date",
        subject: pickupSubject,
        message: say(locale, "That date has passed.", "Cette date est passée."),
      });
      return done();
    }
    // The same year-ahead limit as delivery; pickup used to return before it.
    if (deliveryDate > addStoreDays(today, 365)) {
      changes.push({
        kind: "delivery-date",
        subject: pickupSubject,
        message: say(locale, "That date is too far ahead.", "Cette date est trop éloignée."),
      });
      return done();
    }
    const earliestPickup = earliestPickupDay({
      leadTimeDays,
      hasBouquet,
      handoffCutoff,
      closedDates: capacity.closedDates,
      notBefore: capacity.notBefore,
    });
    if (deliveryDate && deliveryDate >= earliestPickup && isClosed(deliveryDate, capacity)) {
      changes.push({
        kind: "delivery-date",
        subject: pickupSubject,
        message: say(
          locale,
          `We're closed on ${deliveryDate}. Please choose another day.`,
          `Nous sommes fermés le ${deliveryDate}. Veuillez choisir un autre jour.`
        ),
      });
    }
    if (deliveryDate && deliveryDate < earliestPickup) {
      changes.push({
        kind: "delivery-date",
        subject: pickupSubject,
        message: say(
          locale,
          `The earliest pickup for this order is ${earliestPickup}.`,
          `Le ramassage de cette commande est possible à partir du ${earliestPickup}.`
        ),
      });
    }
    // A blank date would let a two-day bouquet be collected tomorrow; record the
    // earliest day instead, as local delivery does with its next open day.
    return done(deliveryDate || earliestPickup);
  }

  if (method === "LOCAL_SAMEDAY") {
    // Same-day is a per-zone promise: the far tiers carry no cutoff at all,
    // because we cannot drive an hour out and back the same afternoon. The
    // cutoff was previously only enforced in the browser.
    const subject = say(locale, "Same-day delivery", "Livraison le jour même");
    const blocker = sameDayBlocker({ zone, hasBouquet, leadTimeDays, booked, cap: capacity });
    if (blocker === "no-same-day") {
      changes.push({
        kind: "delivery-area",
        subject,
        message: say(
          locale,
          `Same-day delivery isn't available in ${t(zone.name, "en")}.`,
          `La livraison le jour même n'est pas offerte dans ${t(zone.name, "fr")}.`
        ),
      });
    } else if (blocker === "past-cutoff") {
      changes.push({
        kind: "delivery-date",
        subject,
        message: say(
          locale,
          `Same-day orders for this area close at ${zone.sameDayCutoff} ET. Please choose another delivery method.`,
          `Les commandes du jour même pour ce secteur ferment à ${zone.sameDayCutoff} HE. Veuillez choisir un autre mode de livraison.`
        ),
      });
    } else if (blocker === "bouquet") {
      changes.push({
        kind: "delivery-date",
        subject,
        message: say(
          locale,
          "Bouquets are made to order and can't go out the same day. Please choose local delivery.",
          "Les bouquets sont faits sur commande et ne peuvent pas partir le jour même. Veuillez choisir la livraison locale."
        ),
      });
    } else if (blocker === "lead-time") {
      changes.push({
        kind: "delivery-date",
        subject,
        message: largeOrder
          ? say(
              locale,
              `Orders of ${LARGE_ORDER_ITEMS} or more baskets need ${leadTimeDays} days to prepare, so they can't go out today. Please choose local delivery.`,
              `Les commandes de ${LARGE_ORDER_ITEMS} paniers ou plus demandent ${leadTimeDays} jours de préparation et ne peuvent donc pas partir aujourd'hui. Veuillez choisir la livraison locale.`
            )
          : say(
              locale,
              `This order needs ${leadTimeDays} days to prepare, so it can't go out today. Please choose local delivery.`,
              `Cette commande demande ${leadTimeDays} jours de préparation et ne peut donc pas partir aujourd'hui. Veuillez choisir la livraison locale.`
            ),
      });
    } else if (blocker === "full" && isClosed(today, capacity)) {
      changes.push({
        kind: "delivery-date",
        subject,
        message: say(
          locale,
          "We're closed today. Please choose local delivery for the next open day.",
          "Nous sommes fermés aujourd'hui. Veuillez choisir la livraison locale pour la prochaine journée disponible."
        ),
      });
    } else if (blocker === "full") {
      changes.push({
        kind: "delivery-date",
        subject,
        message: say(
          locale,
          "Today's same-day deliveries are fully booked. Please choose local delivery for the next open day.",
          "Les livraisons du jour même sont complètes pour aujourd'hui. Veuillez choisir la livraison locale pour la prochaine journée disponible."
        ),
      });
    }
    if (deliveryDate && deliveryDate !== today) {
      changes.push({
        kind: "delivery-date",
        subject: dateSubject,
        message: say(
          locale,
          "Same-day delivery must be for today.",
          "La livraison le jour même doit être pour aujourd'hui."
        ),
      });
    }
    return done(today);
  }

  if (deliveryDate && !parseStoreDate(deliveryDate)) {
    changes.push({
      kind: "delivery-date",
      subject: dateSubject,
      message: say(locale, "That date isn't valid.", "Cette date n'est pas valide."),
    });
    return done();
  }

  // A year out is well beyond any real gifting window.
  if (deliveryDate > addStoreDays(today, 365)) {
    changes.push({
      kind: "delivery-date",
      subject: dateSubject,
      message: say(locale, "That date is too far ahead.", "Cette date est trop éloignée."),
    });
    return done();
  }

  const earliest = earliestScheduledDay({
    zone,
    leadTimeDays,
    hasBouquet,
    handoffCutoff,
    local: method === "LOCAL_STANDARD",
  });

  // Shipping dates are a preference passed to the courier, not a slot on our
  // own route, so the daily delivery limit does not apply to them.
  if (method === "SHIPPING") {
    // The owner's hold is the exception: nothing is packed before it.
    const shipEarliest = earliestShippedDay(earliest, zone, capacity);
    if (deliveryDate && deliveryDate < shipEarliest) {
      changes.push({
        kind: "delivery-date",
        subject: dateSubject,
        message: say(
          locale,
          `The earliest we can deliver this basket to ${t(zone.name, "en")} is ${shipEarliest}.`,
          `La date la plus proche pour ce panier vers ${t(zone.name, "fr")} est le ${shipEarliest}.`
        ),
      });
    }
    return done();
  }

  // Local delivery: the day must also have room on the route.
  const next = firstOpenDay(earliest, booked, capacity);
  if (!deliveryDate) {
    if (!next) changes.push({ kind: "delivery-date", subject: dateSubject, message: fullyBooked });
    return done(next ?? "");
  }
  if (deliveryDate < earliest) {
    const shown = next ?? earliest;
    changes.push({
      kind: "delivery-date",
      subject: dateSubject,
      message: say(
        locale,
        `The earliest we can deliver this basket to ${t(zone.name, "en")} is ${shown}.`,
        `La date la plus proche pour ce panier vers ${t(zone.name, "fr")} est le ${shown}.`
      ),
    });
  } else if (isFull(deliveryDate, booked, capacity)) {
    const after = firstOpenDay(deliveryDate, booked, capacity);
    changes.push({
      kind: "delivery-date",
      subject: dateSubject,
      message: after
        ? isClosed(deliveryDate, capacity)
          ? say(
              locale,
              `We're closed on ${deliveryDate}. The next open day is ${after}.`,
              `Nous sommes fermés le ${deliveryDate}. La prochaine journée disponible est le ${after}.`
            )
          : say(
            locale,
            `${deliveryDate} is fully booked. The next open day is ${after}.`,
            `Le ${deliveryDate} est complet. La prochaine journée disponible est le ${after}.`
          )
        : fullyBooked,
    });
  }
  return done();
}

// ---------------------------------------------------------------------------
// createCheckout
// ---------------------------------------------------------------------------

export type CheckoutResult =
  | { ok: true; mode: "stripe"; url: string }
  /** `token` gates the confirmation page, which no longer trusts the order number. */
  | { ok: true; mode: "offline"; orderNumber: string; token: string }
  | { ok: false; error: string; changes?: CartChange[] };

const FIELD_LABELS: Record<string, [en: string, fr: string]> = {
  email: ["email address", "adresse courriel"],
  phone: ["phone number", "numéro de téléphone"],
  "shipping.fullName": ["recipient's full name", "nom complet du destinataire"],
  "shipping.line1": ["street address", "adresse municipale"],
  "shipping.line2": ["apartment or suite", "appartement ou bureau"],
  "shipping.city": ["city", "ville"],
  "shipping.postalCode": ["postal code", "code postal"],
  "shipping.phone": ["phone number", "numéro de téléphone"],
  giftMessage: ["gift message", "message cadeau"],
  deliveryDate: ["delivery date", "date de livraison"],
  deliveryNotes: ["delivery notes", "notes de livraison"],
  discountCode: ["discount code", "code de rabais"],
};

/**
 * Names the field that failed. The old reply to every failure was "Please
 * complete all required fields", which sent customers who had filled in
 * everything back over a form with nothing visibly wrong on it.
 */
function describeInvalidInput(error: z.ZodError, locale: string): string {
  const issue = error.issues[0];
  const path = issue?.path.join(".") ?? "";
  if (path.startsWith("items")) {
    return say(
      locale,
      "Something in your bag couldn't be read. Please remove it, add it again and retry.",
      "Un article de votre sac n'a pas pu être lu. Veuillez le retirer, l'ajouter de nouveau et réessayer."
    );
  }
  const label = FIELD_LABELS[path];
  if (!label) {
    return say(
      locale,
      "We couldn't read your order details. Please refresh the page and try again.",
      "Nous n'avons pas pu lire les détails de votre commande. Veuillez actualiser la page et réessayer."
    );
  }
  if (issue.code === "too_big") {
    return say(
      locale,
      `The ${label[0]} is too long. Please shorten it and try again.`,
      `Ce champ est trop long : ${label[1]}. Veuillez le raccourcir et réessayer.`
    );
  }
  if (issue.code === "too_small") {
    return say(
      locale,
      `Please enter the ${label[0]}.`,
      `Veuillez remplir ce champ : ${label[1]}.`
    );
  }
  return say(
    locale,
    `Please check the ${label[0]}.`,
    `Veuillez vérifier ce champ : ${label[1]}.`
  );
}

export async function createCheckout(rawInput: CheckoutInput): Promise<CheckoutResult> {
  const parsed = checkoutSchema.safeParse(rawInput);
  if (!parsed.success) {
    // The parse failed, so the locale is read off the raw input.
    const rawLocale = (rawInput as { locale?: unknown } | null)?.locale === "fr" ? "fr" : "en";
    // Which field and why, never what was typed: this is the only trace of an
    // order that was turned away before it existed.
    console.error(
      "[checkout] input refused:",
      parsed.error.issues.map((i) => `${i.path.join(".")} (${i.code})`).join(", ")
    );
    return { ok: false, error: describeInvalidInput(parsed.error, rawLocale) };
  }
  const input = parsed.data;

  const locale = input.locale;

  // Honeypot: quietly refuse rather than explaining what gave it away.
  if (input.company.trim()) {
    return {
      ok: false,
      error: say(locale, "We couldn't process that request.", "Nous n'avons pas pu traiter cette demande."),
    };
  }

  const limit = await rateLimitBoth("checkout", input.email);
  if (!limit.ok) return { ok: false, error: rateLimitMessage(limit, fr(locale)) };

  const settings = await getSettings();
  const session = await getSession();

  // Before anything is counted: this customer's own open checkouts must not
  // take the stock or the delivery slot they are trying to book again.
  await supersedePendingCheckouts(session?.sub);

  const resolved = await resolveLineItems(input.items, locale, settings.gifting.premiumCardFeeCents);
  if (!resolved.ok) {
    return {
      ok: false,
      error: say(
        locale,
        "Some items in your bag have changed. Please review your order.",
        "Certains articles de votre panier ont changé. Veuillez revoir votre commande."
      ),
      changes: resolved.changes,
    };
  }
  const lines = resolved.lines;
  if (lines.length === 0) {
    return { ok: false, error: say(locale, "Your cart is empty.", "Votre panier est vide.") };
  }
  // The bag caps this too, but a stale or hand-edited cart must not get past it.
  const itemCount = lines.reduce((n, l) => n + l.quantity, 0);
  if (itemCount > MAX_ORDER_ITEMS) {
    return {
      ok: false,
      error: say(
        locale,
        `Online orders are limited to ${MAX_ORDER_ITEMS} baskets. For a larger order, please contact us and we'll arrange it.`,
        `Les commandes en ligne sont limitées à ${MAX_ORDER_ITEMS} paniers. Pour une commande plus importante, veuillez nous contacter.`
      ),
    };
  }

  const method: DeliveryMethod = input.deliveryMethod;

  // --- Zone ---
  // The postal code decides where this is going. The province dropdown is only
  // a cross-check: it is a guess the customer can get wrong, and trusting it is
  // how an order to Toronto could previously be taxed at the Alberta rate.
  const zones = await getZones();
  const pickup = pickupZone(zones);
  let zone;
  // What is stored on the order: for delivery, the postal code in standard
  // form and the province it actually belongs to, not what was sent.
  let shipping = input.shipping;

  if (method === "PICKUP") {
    if (!pickup) {
      return {
        ok: false,
        error: say(locale, "Pickup isn't available.", "Le ramassage n'est pas disponible."),
      };
    }
    zone = pickup;
  } else {
    const match = await resolveZone(input.shipping.postalCode);
    if (!match.ok) {
      const message =
        match.reason === "invalid-postal"
          ? say(
              locale,
              "That doesn't look like a Canadian postal code. Please check it. For a gift going to the United States, contact us for a quote.",
              "Ce code postal canadien semble incorrect. Veuillez le vérifier. Pour un envoi aux États-Unis, écrivez-nous pour obtenir un prix."
            )
          : match.reason === "quote"
          ? say(
              locale,
              "We can reach this address, but it has to be quoted by hand. Please contact us and we'll arrange it.",
              "Nous pouvons livrer à cette adresse, mais le tarif doit être établi manuellement. Veuillez nous contacter."
            )
          : say(
              locale,
              "We don't deliver to this area yet. Pickup from our Mississauga studio is available for any address.",
              "Nous ne livrons pas encore dans cette région. Le ramassage à notre atelier de Mississauga demeure possible."
            );
      return {
        ok: false,
        error: message,
        changes: [
          {
            kind: "delivery-area",
            subject: say(locale, "Delivery address", "Adresse de livraison"),
            message,
          },
        ],
      };
    }
    zone = match.zone;

    // The postal code sets the fee and whether same-day is offered, so it has
    // to be a whole, real postal code that agrees with the city. A Mississauga
    // postal code on an Oshawa address used to get the Mississauga rate.
    const addressSubject = say(locale, "Delivery address", "Adresse de livraison");
    const postalCode = normalizePostalCode(input.shipping.postalCode);
    const city = input.shipping.city.trim();
    const cityCheck = postalCode ? checkCityForPostal(city, match.fsa, zone.kind === "LOCAL") : null;
    const addressProblem = !postalCode
      ? say(
          locale,
          "Please check the postal code. It should be six characters, letters and numbers alternating, for example L5B 1M2.",
          "Veuillez vérifier le code postal. Il compte six caractères, lettres et chiffres en alternance, par exemple L5B 1M2."
        )
      : !cityCheck || cityCheck.ok
      ? null
      : cityCheck.reason === "mismatch"
      ? say(
          locale,
          `The postal code ${postalCode} is in ${cityCheck.expected.join(" / ")}, not ${city}. Please check the city and the postal code.`,
          `Le code postal ${postalCode} se trouve à ${cityCheck.expected.join(" / ")}, et non à ${city}. Veuillez vérifier la ville et le code postal.`
        )
      : cityCheck.reason === "wrong-postal"
      ? say(
          locale,
          `The postal code ${postalCode} isn't in ${cityCheck.city}. Please check the city and the postal code.`,
          `Le code postal ${postalCode} ne se trouve pas à ${cityCheck.city}. Veuillez vérifier la ville et le code postal.`
        )
      : say(
          locale,
          "We couldn't confirm this address. Please contact us and we'll arrange the delivery.",
          "Nous n'avons pas pu confirmer cette adresse. Veuillez nous contacter pour organiser la livraison."
        );
    if (addressProblem) {
      return {
        ok: false,
        error: addressProblem,
        changes: [{ kind: "delivery-area", subject: addressSubject, message: addressProblem }],
      };
    }
    shipping = { ...input.shipping, city, postalCode: postalCode!, province: match.province };
  }

  // Anything that cannot survive a carrier is local and pickup only. This used
  // to be discovered at packing time, after the customer had paid.
  if (zone.kind === "SHIPPING") {
    const blocked = lines.filter((l) => !l.shippable);
    if (blocked.length) {
      return {
        ok: false,
        error: say(
          locale,
          "Some items in your bag can't be shipped. They're available for local delivery or pickup.",
          "Certains articles de votre panier ne peuvent pas être expédiés. Ils sont offerts en livraison locale ou en ramassage."
        ),
        changes: blocked.map((l) => ({
          kind: "not-shippable" as const,
          subject: l.name,
          message: say(
            locale,
            "Too perishable to ship. Choose local delivery or pickup.",
            "Trop périssable pour l'expédition. Choisissez la livraison locale ou le ramassage."
          ),
        })),
      };
    }
  }

  // Three or more baskets take two days to make, whatever is in them.
  const leadTimeDays = lines.reduce((max, l) => Math.max(max, l.leadTimeDays), sizeLeadDays(itemCount));
  const [bouquets, booked] = await Promise.all([
    bouquetProductIds(lines.flatMap((l) => (l.productId ? [l.productId] : []))),
    LOCAL_METHODS.includes(method)
      ? // A year ahead, matching the furthest date we accept.
        bookedLocalDeliveries(storeYmd(), 366)
      : Promise.resolve(new Map<string, number>()),
  ]);
  const { changes: deliveryChanges, date: deliveryDate } = validateDelivery({
    zone,
    method,
    deliveryDate: input.deliveryDate,
    leadTimeDays,
    largeOrder: itemCount >= LARGE_ORDER_ITEMS,
    hasBouquet: bouquets.size > 0,
    handoffCutoff: settings.delivery.orderCutoff,
    booked,
    capacity: settings.delivery,
    locale,
  });
  if (deliveryChanges.length) {
    return {
      ok: false,
      error: say(
        locale,
        "We can't deliver this order as entered. Please review the delivery details.",
        "Nous ne pouvons pas livrer cette commande telle quelle. Veuillez revoir les détails de livraison."
      ),
      changes: deliveryChanges,
    };
  }

  // Tax follows the postal code, not the dropdown. Pickup is always collected
  // here, so it is taxed at our own rate.
  const taxProvince = method === "PICKUP" ? settings.contact.province : shipping.province;

  // --- Discount ---
  // The card upgrade is part of the line, so it counts toward the subtotal,
  // discounts and the free-delivery threshold like any other add-on.
  const subtotalCents = lines.reduce((s, l) => s + (l.unitPriceCents + l.cardFeeCents) * l.quantity, 0);
  let discount: DiscountCode | null = null;
  let discountReserved = false;

  if (input.discountCode) {
    const code = input.discountCode.toUpperCase().trim();
    const found = await prisma.discountCode.findUnique({ where: { code } });
    const check = computeDiscount(found, subtotalCents);
    if (!check.valid) {
      return {
        ok: false,
        error: say(locale, "That discount code isn't valid.", "Ce code de rabais n'est pas valide."),
        changes: [
          {
            kind: "discount",
            subject: code,
            message: check.reason ?? say(locale, "Not applicable.", "Non applicable."),
          },
        ],
      };
    }
    // Open checkouts count as uses, so the same code can't be paid twice from
    // two browsers. This browser's own earlier checkout was closed above.
    // A first-order code is one use per customer whatever its own setting.
    const perCustomer = found!.perCustomerLimit ?? (FIRST_ORDER_CODES.has(code) ? 1 : null);
    if (perCustomer !== null) {
      const used = await customerRedemptions(code, input.email, session?.sub);
      if (used >= perCustomer) {
        return {
          ok: false,
          error: say(
            locale,
            "You've already used this discount code.",
            "Vous avez déjà utilisé ce code de rabais."
          ),
          changes: [
            {
              kind: "discount",
              subject: code,
              message: say(locale, "Limit reached for this customer.", "Limite atteinte pour ce client."),
            },
          ],
        };
      }
    }
    if (FIRST_ORDER_CODES.has(code) && (await hasPriorOrder(input.email, session?.sub))) {
      return {
        ok: false,
        error: say(
          locale,
          "This code is for first orders only.",
          "Ce code est réservé à une première commande."
        ),
        changes: [
          {
            kind: "discount",
            subject: code,
            message: say(locale, "First orders only.", "Première commande seulement."),
          },
        ],
      };
    }
    discountReserved = await reserveDiscount(code);
    if (!discountReserved) {
      return {
        ok: false,
        error: say(
          locale,
          "That discount code has just been fully redeemed.",
          "Ce code de rabais vient d'être entièrement utilisé."
        ),
        changes: [
          {
            kind: "discount",
            subject: code,
            message: say(locale, "No redemptions left.", "Plus aucune utilisation disponible."),
          },
        ],
      };
    }
    discount = found;
  }

  /** Undo the reservation on any path that doesn't end in a live checkout. */
  const releaseIfReserved = async () => {
    if (discountReserved && discount) await releaseDiscount(discount.code);
  };

  const totals = computeTotals({
    settings,
    zone,
    lines: lines.map((l) => ({ unitPriceCents: l.unitPriceCents + l.cardFeeCents, quantity: l.quantity })),
    province: taxProvince,
    method,
    discount,
  });

  // Stripe refuses a charge under 50 cents, so a discount that leaves a few
  // cents would fail at the payment page. A total of exactly 0 is fine: the
  // session completes as "no_payment_required" and settles like a payment.
  if (totals.totalCents > 0 && totals.totalCents < 50) {
    await releaseIfReserved();
    return {
      ok: false,
      error: say(
        locale,
        "This discount leaves a total below the 50 cent minimum we can charge. Please add to your order or remove the code.",
        "Ce rabais laisse un total inférieur au minimum de 50 cents que nous pouvons facturer. Veuillez ajouter un article ou retirer le code."
      ),
    };
  }

  // Each unpaid local order holds one of a day's few delivery slots for 45
  // minutes, so one visitor can only open a handful an hour. A real customer
  // retrying closes their earlier attempt instead of adding to it.
  if (LOCAL_METHODS.includes(method)) {
    const local = await rateLimitByIp("localCheckout");
    if (!local.ok) {
      await releaseIfReserved();
      return { ok: false, error: rateLimitMessage(local, fr(locale)) };
    }
  }

  const orderNumber = generateOrderNumber();
  const stripeReady = isStripeConfigured();

  if (!stripeReady && !offlineOrdersAllowed()) {
    await releaseIfReserved();
    console.error("[checkout] Stripe is not configured and ALLOW_OFFLINE_ORDERS is not set.");
    return {
      ok: false,
      error: say(
        locale,
        "Payments are temporarily unavailable. Please try again shortly.",
        "Les paiements sont temporairement indisponibles. Veuillez réessayer sous peu."
      ),
    };
  }

  let order;
  try {
    order = await prisma.order.create({
      data: {
        orderNumber,
        userId: session?.sub ?? null,
        email: input.email.toLowerCase(),
        phone: input.phone || null,
        status: "PENDING",
        deliveryMethod: method,
        deliveryZoneKey: zone.key,
        locale,
        subtotalCents: totals.subtotalCents,
        shippingCents: totals.shippingCents,
        taxCents: totals.taxCents,
        discountCents: totals.discountCents,
        totalCents: totals.totalCents,
        discountCode: discount?.code ?? null,
        giftMessage: input.giftMessage || null,
        deliveryDate: deliveryDate ? parseStoreDate(deliveryDate) : null,
        deliveryNotes: input.deliveryNotes || null,
        shipping,
        items: {
          create: lines.map((l) => ({
            productId: l.productId,
            variantId: l.variantId,
            slug: l.slug,
            name: l.name,
            variantLabel: l.variantLabel,
            imageUrl: l.imageUrl,
            unitPriceCents: l.unitPriceCents,
            quantity: l.quantity,
            isCustom: l.isCustom,
            customConfig: l.customConfig as object | undefined,
            giftMessage: l.giftMessage,
            cardFeeCents: l.cardFeeCents,
          })),
        },
        timeline: { create: { label: "Order placed", note: "Awaiting payment" } },
      },
    });
  } catch (err) {
    await releaseIfReserved();
    console.error("[checkout] Could not record the order:", err);
    return {
      ok: false,
      error: say(
        locale,
        "We couldn't record your order. Please try again.",
        "Nous n'avons pas pu enregistrer votre commande. Veuillez réessayer."
      ),
    };
  }

  // So this browser's next attempt can close this one (see supersedePendingCheckouts).
  await rememberCheckout(order.id);

  const emailItems: OrderEmailItem[] = lines.map((l) => ({
    name: l.name,
    variantLabel: l.variantLabel,
    quantity: l.quantity,
    unitPriceCents: l.unitPriceCents,
    isCustom: l.isCustom,
    customItems: l.customItems,
    giftMessage: l.giftMessage,
    cardFeeCents: l.cardFeeCents,
  }));
  const emailData = {
    orderNumber,
    email: order.email,
    locale,
    phone: order.phone,
    items: emailItems,
    subtotalCents: totals.subtotalCents,
    shippingCents: totals.shippingCents,
    taxCents: totals.taxCents,
    discountCents: totals.discountCents,
    totalCents: totals.totalCents,
    discountCode: order.discountCode,
    deliveryMethod: method,
    deliveryDate: order.deliveryDate,
    deliveryNotes: order.deliveryNotes,
    shipping,
    giftMessage: input.giftMessage,
  };

  // --- Stripe ---
  if (stripeReady) {
    try {
      const stripe = getStripe();
      // French lives under /fr and locale detection is off, so an unprefixed
      // return link brought a French customer back to English pages.
      const site = siteUrl() + (fr(locale) ? "/fr" : "");

      const lineItems = lines.map((l) => ({
        quantity: l.quantity,
        price_data: {
          currency: "cad",
          unit_amount: l.unitPriceCents,
          product_data: {
            name: l.name + (l.variantLabel ? ` (${l.variantLabel})` : ""),
          },
        },
      }));
      // The card upgrade is its own Stripe line so the receipt shows what was paid for.
      for (const l of lines) {
        if (l.cardFeeCents > 0) {
          lineItems.push({
            quantity: l.quantity,
            price_data: {
              currency: "cad",
              unit_amount: l.cardFeeCents,
              product_data: {
                name: say(locale, "Premium greeting card for", "Carte de vœux premium pour") + ` ${l.name}`,
              },
            },
          });
        }
      }
      if (totals.shippingCents > 0) {
        lineItems.push({
          quantity: 1,
          price_data: {
            currency: "cad",
            unit_amount: totals.shippingCents,
            product_data: { name: "Shipping" },
          },
        });
      }
      if (totals.taxCents > 0) {
        lineItems.push({
          quantity: 1,
          price_data: {
            currency: "cad",
            unit_amount: totals.taxCents,
            product_data: { name: "Sales tax (HST/GST/PST)" },
          },
        });
      }

      // The coupon is single-use and short-lived, and its id rides along in the
      // session metadata so the webhook can delete it once the session settles.
      const discounts: { coupon: string }[] = [];
      let couponId: string | undefined;
      if (totals.discountCents > 0) {
        const coupon = await stripe.coupons.create(
          {
            amount_off: totals.discountCents,
            currency: "cad",
            duration: "once",
            max_redemptions: 1,
            redeem_by: Math.floor(Date.now() / 1000) + 60 * 60 * 25,
            name: discount?.code ?? "Discount",
            metadata: { orderId: order.id },
          },
          { idempotencyKey: `coupon_${order.id}` }
        );
        couponId = coupon.id;
        discounts.push({ coupon: coupon.id });
      }

      const checkout = await stripe.checkout.sessions.create(
        {
          mode: "payment",
          // Stripe's default is 24 hours, but the delivery slot is only held for
          // PENDING_HOLD_MINUTES. Paying hours later could book a full day, or a
          // same-day order after the cutoff or after the day had passed.
          // Expiring a little inside the hold closes that (Stripe's minimum is
          // 30 minutes); the expired webhook then cancels the order.
          expires_at: Math.floor(Date.now() / 1000) + (PENDING_HOLD_MINUTES - 5) * 60,
          line_items: lineItems,
          discounts,
          customer_email: order.email,
          locale: locale === "fr" ? "fr-CA" : "en",
          success_url: `${site}/order/${orderNumber}?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${site}/checkout?canceled=1`,
          metadata: {
            orderId: order.id,
            orderNumber,
            ...(couponId ? { couponId } : {}),
          },
          payment_intent_data: { metadata: { orderId: order.id, orderNumber } },
        },
        // Retrying the same order must never create a second charge.
        { idempotencyKey: `checkout_${order.id}` }
      );

      // Past this point the session is live and the customer is about to be sent
      // to it, so a failed write must never reach the catch below: that would
      // cancel the order and release the discount while a payable session still
      // exists. The webhook keys off metadata.orderId, not this column, which is
      // only used to expire an abandoned session (actions/orders.ts), so losing
      // it costs housekeeping and nothing else.
      await prisma.order
        .update({ where: { id: order.id }, data: { stripeSessionId: checkout.id } })
        .catch((err) => console.error("[checkout] could not record stripeSessionId:", err));

      return { ok: true, mode: "stripe", url: checkout.url! };
    } catch (err) {
      // Previously this fell through to the offline path: the customer was
      // emailed "order confirmed" and the admin told to pack it, with nobody
      // having paid. Fail loudly instead.
      console.error("[checkout] Stripe session creation failed:", err);
      await releaseIfReserved();
      await prisma.order
        .update({
          where: { id: order.id },
          data: {
            status: "CANCELLED",
            cancelledAt: new Date(),
            discountCode: null,
            timeline: { create: { label: "Cancelled", note: "Payment session could not be created" } },
          },
        })
        .catch(() => {});
      return {
        ok: false,
        error: say(
          locale,
          "We couldn't reach our payment provider. Nothing has been charged. Please try again in a moment.",
          "Nous n'avons pas pu joindre notre fournisseur de paiement. Rien n'a été facturé. Veuillez réessayer dans un instant."
        ),
      };
    }
  }

  // --- Offline path (explicitly enabled, no Stripe) ---
  // The order exists but is unpaid, and both emails say so.
  await sendOrderAwaitingPayment(emailData);
  await sendAdminOrderNotice(emailData, { paid: false });
  return {
    ok: true,
    mode: "offline",
    orderNumber,
    token: await signOrderToken(orderNumber),
  };
}

// ---------------------------------------------------------------------------
// Discount preview
// ---------------------------------------------------------------------------

export async function validateDiscountCode(
  code: string,
  subtotalCents: number,
  locale: "en" | "fr" = "en"
): Promise<{ valid: boolean; label?: string; discountCents?: number; freeShipping?: boolean; reason?: string }> {
  if (!code) return { valid: false };

  const limit = await rateLimitByIp("discountCheck");
  if (!limit.ok) return { valid: false, reason: rateLimitMessage(limit, fr(locale)) };

  const safeSubtotal = Number.isFinite(subtotalCents)
    ? Math.max(0, Math.min(Math.trunc(subtotalCents), 100_000_00))
    : 0;

  const discount = await prisma.discountCode
    .findUnique({ where: { code: code.toUpperCase().trim() } })
    .catch(() => null);

  const res = computeDiscount(discount, safeSubtotal);
  if (!res.valid) return { valid: false, reason: res.reason };

  const label =
    discount!.type === "PERCENT"
      ? say(locale, `${discount!.value}% off`, `${discount!.value} % de rabais`)
      : discount!.type === "FREE_SHIPPING"
      ? say(locale, "Free shipping", "Livraison gratuite")
      : say(locale, "Discount applied", "Rabais appliqué");

  return {
    valid: true,
    label,
    discountCents: res.discountCents,
    freeShipping: res.freeShipping,
  };
}
