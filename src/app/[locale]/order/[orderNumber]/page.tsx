import { setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import { CheckCircle2, Clock, Package, Truck, Home, Lock, Mail, PenLine } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { settleFromSession } from "@/lib/actions/orders";
import { getSession, getVerifiedAdmin } from "@/lib/auth";
import { verifyOrderToken } from "@/lib/tokens";
import { cn, formatMoney, formatDate } from "@/lib/utils";
import { formatStoreDate, storeYmd } from "@/lib/dates";
import { LOCAL_METHODS, sameDayWindow } from "@/lib/delivery-schedule";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { RestoreBag, type RestorableLine } from "@/components/checkout/RestoreBag";
import { ClearBagOnPaid } from "@/components/checkout/ClearBagOnPaid";
import { TrackPurchase } from "@/components/analytics/TrackPurchase";

export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return {
    title: locale === "fr" ? "Votre commande" : "Your order",
    robots: { index: false, follow: false },
  };
}

/** A still-open Stripe page for this order, if the customer can pay right now. */
async function openSessionUrl(sessionId: string | null): Promise<string | null> {
  if (!sessionId || !isStripeConfigured()) return null;
  try {
    const session = await getStripe().checkout.sessions.retrieve(sessionId);
    return session.status === "open" && session.url ? session.url : null;
  } catch {
    return null;
  }
}

/**
 * Order numbers carry a predictable timestamp prefix, so the order number alone
 * is not a secret. Access requires one of:
 *   - the Stripe session id the customer was redirected back with,
 *   - the signed token in the confirmation email,
 *   - a signed-in owner (matched on userId, or on a *verified* email),
 *   - an admin.
 */
export default async function OrderPage({
  params,
  searchParams,
}: {
  params: Promise<{ orderNumber: string; locale: string }>;
  searchParams: Promise<{ session_id?: string; t?: string }>;
}) {
  const { orderNumber, locale } = await params;
  const { session_id, t } = await searchParams;
  setRequestLocale(locale);
  const fr = locale === "fr";

  let ownsViaSession = false;
  if (session_id) {
    const result = await settleFromSession(orderNumber, session_id);
    ownsViaSession = result.owns;
  }

  let order;
  try {
    order = await prisma.order.findUnique({
      where: { orderNumber },
      include: { items: true, timeline: { orderBy: { createdAt: "asc" } } },
    });
  } catch {
    order = null;
  }

  const session = await getSession();
  const ownsViaToken = await verifyOrderToken(t, orderNumber);
  const ownsViaAccount =
    Boolean(order && session) &&
    (order!.userId === session!.sub ||
      (order!.email === session!.email.toLowerCase() &&
        Boolean(
          await prisma.user
            .findUnique({ where: { id: session!.sub }, select: { emailVerified: true } })
            .then((u) => u?.emailVerified)
            .catch(() => null)
        )));
  // Re-checked against the database, not the token, so a demoted account loses
  // access to customer orders immediately rather than when its cookie expires.
  const isAdmin = session ? Boolean(await getVerifiedAdmin()) : false;

  const authorized = Boolean(order) && (ownsViaSession || ownsViaToken || ownsViaAccount || isAdmin);

  // The same response whether the order is missing or simply not ours, so this
  // page can't be used to probe which order numbers exist.
  if (!authorized) {
    return (
      <div className="container-x max-w-xl py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream">
          <Lock className="h-7 w-7 text-muted" />
        </div>
        <h1 className="mt-5 font-display text-3xl">
          {fr ? "Commande introuvable" : "We can't show this order"}
        </h1>
        <p className="mt-3 text-ink-soft">
          {fr
            ? "Pour des raisons de confidentialité, ouvrez le lien figurant dans votre courriel de confirmation, ou connectez-vous au compte utilisé pour la commande."
            : "For privacy, open the link in your confirmation email, or sign in with the account used to place the order."}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/account/login" className="btn btn-primary">
            {fr ? "Se connecter" : "Sign in"}
          </Link>
          <Link href="/contact" className="btn btn-outline">
            {fr ? "Nous contacter" : "Contact us"}
          </Link>
        </div>
      </div>
    );
  }

  const shipping = order!.shipping as {
    fullName: string;
    line1: string;
    line2?: string;
    city: string;
    province: string;
    postalCode: string;
  };
  const paid = order!.status !== "PENDING" && order!.status !== "CANCELLED";
  // An unpaid order splits four ways, and each needs a different next step.
  // "Payment hasn't been taken yet" used to cover all of them, with no way to
  // pay, including for a customer whose payment was taken and held for review.
  const heldForReview = order!.timeline.some((e) => e.label === "Payment amount mismatch");
  // Written by markOrderPaid when Resend refused the confirmation.
  const emailFailed = order!.timeline.some((e) => e.label === "Confirmation email failed");
  const expired =
    order!.status === "CANCELLED" &&
    order!.timeline.some((e) => e.label === "Cancelled" && e.note === "Checkout expired");
  const payUrl =
    order!.status === "PENDING" && !heldForReview ? await openSessionUrl(order!.stripeSessionId) : null;
  const canRestore = (order!.status === "PENDING" && !heldForReview && !payUrl) || expired;
  const restorable: RestorableLine[] = canRestore
    ? order!.items.flatMap((i) =>
        i.productId && !i.isCustom
          ? [
              {
                productId: i.productId,
                variantId: i.variantId,
                slug: i.slug,
                name: i.name,
                variantLabel: i.variantLabel,
                imageUrl: i.imageUrl,
                unitPriceCents: i.unitPriceCents,
                quantity: i.quantity,
                giftMessage: i.giftMessage,
                cardFeeCents: i.cardFeeCents,
              },
            ]
          : []
      )
    : [];
  const unpaidHeading = heldForReview
    ? fr ? "Paiement en vérification" : "Checking your payment"
    : order!.status === "CANCELLED"
    ? expired
      ? fr ? "Commande non terminée" : "This order wasn't finished"
      : fr ? "Commande annulée" : "Order cancelled"
    : fr ? "Commande reçue" : "Order received";
  const unpaidText = heldForReview
    ? fr
      ? "Votre paiement a été reçu, mais nous devons le vérifier avant de préparer la commande. Nous vous écrirons sous peu."
      : "Your payment came through, but we need to check it before we prepare the order. We'll be in touch shortly."
    : order!.status === "CANCELLED"
    ? expired
      ? fr
        ? "Le paiement n'a pas été complété, donc rien n'a été facturé. Vous pouvez remettre les mêmes paniers dans votre sac et choisir une nouvelle date de livraison."
        : "Payment wasn't completed, so nothing was charged. You can put the same baskets back in your bag and choose a delivery date again."
      : fr
      ? "Cette commande a été annulée. Écrivez-nous si ce n'est pas ce que vous attendiez."
      : "This order was cancelled. Contact us if that isn't what you expected."
    : payUrl
    ? fr
      ? "Votre commande est enregistrée, mais le paiement n'est pas encore fait."
      : "Your order is saved, but payment hasn't been made yet."
    : fr
    ? "Le paiement n'a pas été complété, donc rien n'a été facturé."
    : "Payment wasn't completed, so nothing was charged.";
  const money = (c: number) => formatMoney(c, fr ? "fr-CA" : "en-CA");

  const progress = [
    { icon: CheckCircle2, label: fr ? "Confirmée" : "Confirmed", done: paid },
    {
      icon: Package,
      label: fr ? "Préparée" : "Packed",
      done: ["PROCESSING", "FULFILLED", "SHIPPED", "DELIVERED"].includes(order!.status),
    },
    { icon: Truck, label: fr ? "Expédiée" : "Shipped", done: ["SHIPPED", "DELIVERED"].includes(order!.status) },
    { icon: Home, label: fr ? "Livrée" : "Delivered", done: order!.status === "DELIVERED" },
  ];
  // A cancelled or refunded order is not on its way anywhere.
  const showProgress = !["CANCELLED", "REFUNDED"].includes(order!.status);
  // What the customer can expect from here. Each line matches an email we
  // really send (shipped, delivered), so nothing is promised that won't arrive.
  const nextSteps =
    paid && !["DELIVERED", "REFUNDED"].includes(order!.status)
      ? [
          {
            icon: PenLine,
            title: fr ? "Nous l'emballons à la main" : "We pack it by hand",
            sub: fr
              ? "Votre panier est préparé dans notre atelier de Mississauga, avec votre message à l'intérieur."
              : "Your basket is put together in our Mississauga studio, with your card message inside.",
          },
          {
            icon: Truck,
            title: fr ? "Il part en livraison" : "It goes out for delivery",
            sub: fr
              ? "Nous vous écrivons dès qu'il est en route, avec le suivi lorsqu'un transporteur s'en charge."
              : "We email you when it is on its way, with tracking when a courier carries it.",
          },
          {
            icon: Mail,
            title: fr ? "Il arrive" : "It arrives",
            sub: fr
              ? "Vous recevez un dernier courriel une fois la livraison faite."
              : "You get a final email once it has been delivered.",
          },
        ]
      : [];

  return (
    <div className="container-x max-w-3xl py-16">
      {/* Only on the return from Stripe: the email link, a signed-in customer
          and an admin all open this same page, and none of those is a new sale. */}
      {paid && ownsViaSession && (
        <TrackPurchase
          orderNumber={order!.orderNumber}
          totalCents={order!.totalCents}
          shippingCents={order!.shippingCents}
          taxCents={order!.taxCents}
          coupon={order!.discountCode}
          items={order!.items.map((i) => ({
            id: i.slug ?? i.productId ?? i.name,
            name: i.name,
            variant: i.variantLabel,
            priceCents: i.unitPriceCents + i.cardFeeCents,
            quantity: i.quantity,
          }))}
        />
      )}
      {paid && ownsViaSession && <ClearBagOnPaid orderNumber={order!.orderNumber} />}
      <div className="text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-lilac">
          {paid ? (
            <CheckCircle2 className="h-8 w-8 text-violet-deep" />
          ) : (
            <Clock className="h-8 w-8 text-violet" />
          )}
        </div>
        <h1 className="mt-5 font-display text-4xl">
          {paid ? (fr ? "Merci pour votre commande !" : "Thank you for your order!") : unpaidHeading}
        </h1>
        <p className="mt-2 text-ink-soft">
          {paid
            ? fr
              ? "Nous préparons votre panier avec soin."
              : "We're hand-packing your basket with care."
            : unpaidText}
        </p>
        {!paid && (payUrl || restorable.length > 0) && (
          <div className="mt-5 flex justify-center">
            {payUrl ? (
              <a href={payUrl} className="btn btn-primary">
                {fr ? "Terminer le paiement" : "Complete payment"}
              </a>
            ) : (
              <RestoreBag lines={restorable} />
            )}
          </div>
        )}
        <p className="mt-1 text-sm text-muted">
          {fr ? "Commande" : "Order"}{" "}
          <span className="font-semibold text-ink">{order!.orderNumber}</span>
        </p>
        {/* Only on the return from Stripe. Customers were not finding the
            confirmation (Gmail files it under Promotions for some of them) and
            had no way to notice a mistyped address, so this names the address
            and says where to look. */}
        {paid && ownsViaSession && (
          <p className="mx-auto mt-4 max-w-md text-sm text-ink-soft">
            {emailFailed ? (
              fr ? (
                <>
                  Votre commande est confirmée, mais nous n&apos;avons pas pu envoyer le courriel de
                  confirmation à <span className="font-semibold text-ink">{order!.email}</span>.
                  Conservez cette page et{" "}
                </>
              ) : (
                <>
                  Your order is confirmed, but we couldn&apos;t send the confirmation email to{" "}
                  <span className="font-semibold text-ink">{order!.email}</span>. Keep this page
                  and{" "}
                </>
              )
            ) : fr ? (
              <>
                Nous avons envoyé votre confirmation à{" "}
                <span className="font-semibold text-ink">{order!.email}</span>. Si elle n&apos;est
                pas dans votre boîte de réception d&apos;ici quelques minutes, vérifiez vos dossiers
                Promotions et Indésirables. Si l&apos;adresse est erronée ou que rien n&apos;arrive,{" "}
              </>
            ) : (
              <>
                We&apos;ve sent your confirmation to{" "}
                <span className="font-semibold text-ink">{order!.email}</span>. If it isn&apos;t in
                your inbox within a few minutes, check your Promotions and Spam folders. If the
                address is wrong or nothing arrives,{" "}
              </>
            )}
            <Link href="/contact" className="font-medium text-violet hover:underline">
              {fr ? "écrivez-nous" : "contact us"}
            </Link>
            .
          </p>
        )}
      </div>

      {/* progress: where the order is, before the detail */}
      {showProgress && (
        <ol className="mt-10 grid grid-cols-4">
          {progress.map((s, i) => (
            <li key={s.label} className="relative flex flex-col items-center gap-2 text-center">
              {/* the rail from the previous step's centre to this one's */}
              {i > 0 && (
                <span
                  aria-hidden
                  className={cn("absolute right-1/2 top-5 h-px w-full", s.done ? "bg-violet-deep" : "bg-line-strong")}
                />
              )}
              <span
                className={cn(
                  "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border",
                  s.done ? "border-violet-deep bg-violet-deep text-white" : "border-line-strong bg-white text-muted",
                )}
              >
                <s.icon className="h-4 w-4" strokeWidth={1.8} />
              </span>
              <span className={s.done ? "text-xs font-semibold text-ink" : "text-xs text-muted"}>{s.label}</span>
            </li>
          ))}
        </ol>
      )}

      <div className="mt-10 rounded-lg border border-line bg-white p-6 sm:p-8">
        <ul className="divide-y divide-line">
          {order!.items.map((i) => {
            const cfg = i.customConfig as { items?: { name: string; qty: number }[] } | null;
            return (
              <li key={i.id} className="flex items-center gap-4 py-4 first:pt-0">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-md border border-line bg-cream">
                  {i.imageUrl && <Image src={i.imageUrl} alt="" fill sizes="64px" className="object-cover" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[1.05rem] leading-snug text-ink">{i.name}</p>
                  {i.variantLabel && <p className="text-xs text-muted">{i.variantLabel}</p>}
                  {i.isCustom && cfg?.items?.length ? (
                    <p className="text-xs text-violet">
                      {cfg.items
                        .map((c) => (c.qty > 1 ? `${c.name} × ${c.qty}` : c.name))
                        .join(", ")}
                    </p>
                  ) : null}
                  {i.giftMessage && (
                    <p className="mt-1 rounded-lg bg-cream px-2 py-1 text-xs italic text-ink-soft">
                      &ldquo;{i.giftMessage}&rdquo;
                    </p>
                  )}
                  {i.cardFeeCents > 0 && (
                    <p className="text-xs text-violet">
                      {fr ? "Carte de vœux premium" : "Premium greeting card"} · +{money(i.cardFeeCents)}
                    </p>
                  )}
                  <p className="text-xs text-muted">
                    {fr ? "Qté" : "Qty"} {i.quantity}
                  </p>
                </div>
                <span className="text-sm font-semibold">
                  {money((i.unitPriceCents + i.cardFeeCents) * i.quantity)}
                </span>
              </li>
            );
          })}
        </ul>
        <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">{fr ? "Sous-total" : "Subtotal"}</dt>
            <dd>{money(order!.subtotalCents)}</dd>
          </div>
          {order!.discountCents > 0 && (
            <div className="flex justify-between">
              <dt className="text-muted">{fr ? "Rabais" : "Discount"}</dt>
              <dd className="text-success">−{money(order!.discountCents)}</dd>
            </div>
          )}
          <div className="flex justify-between">
            <dt className="text-muted">{fr ? "Livraison" : "Shipping"}</dt>
            <dd>{order!.shippingCents ? money(order!.shippingCents) : fr ? "Gratuite" : "Free"}</dd>
          </div>
          {order!.taxCents > 0 && (
            <div className="flex justify-between">
              <dt className="text-muted">{fr ? "Taxes" : "Tax"}</dt>
              <dd>{money(order!.taxCents)}</dd>
            </div>
          )}
          <div className="flex justify-between border-t border-line pt-3 text-base font-semibold">
            <dt>Total</dt>
            <dd>{money(order!.totalCents)}</dd>
          </div>
          {order!.refundedCents > 0 && (
            <div className="flex justify-between text-sm">
              <dt className="text-muted">{fr ? "Remboursé" : "Refunded"}</dt>
              <dd className="text-success">−{money(order!.refundedCents)}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {fr ? "Livraison à" : "Delivering to"}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {shipping.fullName}
              <br />
              {shipping.line1}
              {shipping.line2 ? `, ${shipping.line2}` : ""}
              <br />
              {shipping.city}, {shipping.province} {shipping.postalCode}
            </p>
            {order!.deliveryDate && (
              <p className="mt-2 text-xs text-muted">
                {LOCAL_METHODS.includes(order!.deliveryMethod)
                  ? fr ? "Date de livraison" : "Delivery date"
                  : fr ? "Date souhaitée" : "Preferred date"}
                :{" "}
                {formatStoreDate(order!.deliveryDate, fr ? "fr-CA" : "en-CA")}
                {order!.deliveryMethod === "LOCAL_SAMEDAY" &&
                  `, ${sameDayWindow(storeYmd(order!.deliveryDate), fr)}`}
              </p>
            )}
          </div>
          {order!.giftMessage && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                {fr ? "Message cadeau" : "Gift message"}
              </p>
              <p className="mt-1 rounded-lg bg-cream px-3 py-2 text-sm italic text-ink-soft">
                &ldquo;{order!.giftMessage}&rdquo;
              </p>
            </div>
          )}
        </div>

        {order!.trackingNumber && (
          <div className="mt-5 border-t border-line pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              {fr ? "Suivi" : "Tracking"}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {order!.carrier} {order!.trackingNumber}
            </p>
            {order!.trackingUrl && (
              <a
                href={order!.trackingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm font-medium text-violet hover:underline"
              >
                {fr ? "Suivre ce colis" : "Track this parcel"}
              </a>
            )}
          </div>
        )}
      </div>

      {nextSteps.length > 0 && (
        <div className="mt-8 rounded-lg bg-cream p-6 sm:p-8">
          <p className="caps">{fr ? "La suite" : "What happens next"}</p>
          <ol className="mt-5 grid gap-6 sm:grid-cols-3">
            {nextSteps.map((n) => (
              <li key={n.title}>
                <n.icon className="h-5 w-5 text-violet-deep" strokeWidth={1.6} />
                <p className="mt-3 font-semibold text-ink">{n.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{n.sub}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      <p className="mt-4 text-center text-xs text-muted">
        {fr ? "Commandée le" : "Placed"} {formatDate(order!.createdAt, fr ? "fr-CA" : "en-CA")}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/baskets" className="btn btn-primary">
          {fr ? "Continuer vos achats" : "Continue shopping"}
        </Link>
        <Link href="/contact" className="btn btn-outline">
          {fr ? "Une question ? Écrivez-nous" : "A question? Contact us"}
        </Link>
      </div>
    </div>
  );
}
