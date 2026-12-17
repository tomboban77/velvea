import { prisma } from "./prisma";
import { canonicalSocialUrl } from "./seo";

export type SiteSettings = {
  contact: {
    email: string;
    phone: string;
    addressLine: string;
    city: string;
    province: string;
    postalCode: string;
    hours: string;
    /**
     * The Business Profile's "Ask for reviews" link (g.page/r/...). The
     * delivered email asks every customer with it; when empty it falls back to
     * the profile's Maps URL, where the review button is one tap away.
     */
    googleReviewUrl: string;
  };
  social: {
    instagram: string;
    facebook: string;
    pinterest: string;
    tiktok: string;
    youtube: string;
    /**
     * The verified Google Business Profile's public Maps URL. Not a social
     * network and it gets no footer button — it lives here because everything
     * in this object feeds the Organization `sameAs`, and a link to the
     * verified profile is the strongest "this website is that business" signal
     * available for telling this Velvea apart from the unrelated brands sharing
     * the name.
     */
    googleBusiness: string;
  };
  delivery: {
    /**
     * The daily production cutoff, "HH:MM" in store time. Orders placed after
     * it start their lead time tomorrow.
     *
     * Per-zone same-day cutoffs live on the zone itself, because how late we
     * can still reach somebody depends entirely on how far away they are.
     * Delivery fees are not here either — they belong to the zone that charges
     * them. See `prisma/zones.ts` and Admin -> Delivery zones.
     */
    orderCutoff: string;
    /**
     * GTA deliveries we can drive per day. Once a day is full, the next local
     * order goes to the next day with room. Weekends hold more because the
     * route runs all day rather than one evening.
     */
    weekdayCapacity: number;
    weekendCapacity: number;
    /**
     * Days the studio is closed ("YYYY-MM-DD"): holidays, time off. No local
     * delivery, same-day or pickup is booked on them. See delivery-schedule.ts.
     */
    closedDates: string[];
    /**
     * "No delivery before" ("YYYY-MM-DD", or "" when off). Set when the days
     * ahead are already taken by orders the site cannot count: custom baskets,
     * phone orders. Every day before it is treated as fully booked for local
     * delivery, same-day and pickup. It lapses by itself once the day arrives.
     */
    notBefore: string;
  };
  home: {
    /**
     * Baskets on the homepage hero shelf, in slot order. Up to seven. Empty
     * slots are filled automatically (featured first, then newest).
     */
    heroProductIds: string[];
    /** Which picked basket sits in the centre, largest. Null means the first. */
    heroLeadId: string | null;
    /** How many baskets each homepage collection tab shows before "See all". */
    collectionLimit: number;
  };
  tax: {
    // Combined sales-tax rate (%) applied by destination province.
    rates: Record<string, number>;
    default: number;
  };
  gifting: {
    /**
     * Flat fee, in cents, for upgrading the free Velvea card to a full-size
     * store-bought greeting card with the message inside. Charged
     * per basket. The free card stays free.
     */
    premiumCardFeeCents: number;
  };
};

// Combined sales tax by province. Only ON applies while we serve one province;
// the rest are kept so expanding is a zone change, not a code change.
export const DEFAULT_SETTINGS: SiteSettings = {
  contact: {
    email: "giftsvelvea@gmail.com",
    phone: "+1 (647) 453-3398",
    addressLine: "5105 Hurontario Street",
    city: "Mississauga",
    province: "ON",
    postalCode: "L4Z 0C9",
    hours: "Mon–Sat, 8am–8pm · Sun, 8am–7pm ET",
    googleReviewUrl: "",
  },
  // Empty, not placeholder handles. These defaults publish twice: as the
  // footer's social buttons and as the homepage Organization `sameAs`, which is
  // the signal Google uses to tell this Velvea apart from the unrelated brands
  // sharing the name. A guessed URL sends customers to an account we do not own
  // and points that signal at a profile that never links back, which is worse
  // than saying nothing. An account only appears once its real URL is entered
  // in Admin -> Settings.
  social: {
    instagram: "",
    facebook: "",
    pinterest: "",
    tiktok: "",
    youtube: "",
    googleBusiness: "",
  },
  delivery: {
    orderCutoff: "19:00",
    weekdayCapacity: 4,
    weekendCapacity: 10,
    closedDates: [],
    notBefore: "",
  },
  home: {
    heroProductIds: [],
    heroLeadId: null,
    collectionLimit: 8,
  },
  // Velvea is a small supplier: taxable revenue is under the $30,000 threshold
  // at which GST/HST registration becomes mandatory, so no tax is charged. It
  // is not that the rate is unknown — charging tax without a registration
  // number to remit it against is not permitted.
  //
  // When revenue passes $30,000 over four consecutive quarters, registration
  // is required and the rate goes back. The real combined rates, for when that
  // day comes: ON 13, QC 14.975, BC 12, AB 5, SK 11, MB 12, NB 15, NS 14,
  // PE 15, NL 15, YT 5, NT 5, NU 5.
  //
  // Note the threshold is crossed by a single sale, not at a quarter end: the
  // order that takes you past $30,000 is itself taxable.
  tax: {
    rates: {
      ON: 0,
    },
    default: 0,
  },
  // GTA florists charge $5.75 to $7.99 for a retail card; $6.99 sits at the median
  // and covers the card plus the handling.
  gifting: {
    premiumCardFeeCents: 699,
  },
};

const SETTINGS_KEY = "site";

let cache: { value: SiteSettings; at: number } | null = null;
const TTL = 30_000;

/** Deep-merge stored overrides over defaults; resilient if the DB is offline. */
/**
 * Social links are pasted in by hand, and the share links social apps hand out
 * carry per-account tokens (Instagram's QR share appends `?stkn=...`). One of
 * those reached production and was published in the homepage's Organization
 * `sameAs`. Normalising on read means every consumer — the footer links and the
 * structured data alike — gets the profile URL rather than whatever was pasted,
 * without needing the stored value to be corrected first.
 */
function normalizeSocial(social: SiteSettings["social"]): SiteSettings["social"] {
  const clean = (v: string) => (v ? canonicalSocialUrl(v) ?? "" : "");
  return {
    instagram: clean(social.instagram),
    facebook: clean(social.facebook),
    pinterest: clean(social.pinterest),
    tiktok: clean(social.tiktok),
    youtube: clean(social.youtube),
    googleBusiness: clean(social.googleBusiness),
  };
}

export async function getSettings(): Promise<SiteSettings> {
  if (cache && Date.now() - cache.at < TTL) return cache.value;
  try {
    const row = await prisma.setting.findUnique({ where: { key: SETTINGS_KEY } });
    const stored = (row?.value as Partial<SiteSettings>) ?? {};
    const merged: SiteSettings = {
      contact: { ...DEFAULT_SETTINGS.contact, ...stored.contact },
      social: normalizeSocial({ ...DEFAULT_SETTINGS.social, ...stored.social }),
      delivery: { ...DEFAULT_SETTINGS.delivery, ...stored.delivery },
      home: { ...DEFAULT_SETTINGS.home, ...stored.home },
      tax: {
        rates: { ...DEFAULT_SETTINGS.tax.rates, ...stored.tax?.rates },
        default: stored.tax?.default ?? DEFAULT_SETTINGS.tax.default,
      },
      gifting: { ...DEFAULT_SETTINGS.gifting, ...stored.gifting },
    };
    cache = { value: merged, at: Date.now() };
    return merged;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(patch: Partial<SiteSettings>): Promise<void> {
  const current = await getSettings();
  const next: SiteSettings = {
    contact: { ...current.contact, ...patch.contact },
    social: { ...current.social, ...patch.social },
    delivery: { ...current.delivery, ...patch.delivery },
    home: { ...current.home, ...patch.home },
    tax: {
      rates: { ...current.tax.rates, ...patch.tax?.rates },
      default: patch.tax?.default ?? current.tax.default,
    },
    gifting: { ...current.gifting, ...patch.gifting },
  };
  await prisma.setting.upsert({
    where: { key: SETTINGS_KEY },
    create: { key: SETTINGS_KEY, value: next as object },
    update: { value: next as object },
  });
  cache = { value: next, at: Date.now() };
}

export function taxRateForProvince(settings: SiteSettings, province?: string): number {
  if (!province) return settings.tax.default;
  return settings.tax.rates[province.toUpperCase()] ?? settings.tax.default;
}
