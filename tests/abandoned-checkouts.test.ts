import { describe, expect, it } from "vitest";
import { describeAbandoned, type AbandonedOrder } from "@/lib/abandoned-checkouts";

const CREATED = new Date("2026-12-10T15:00:00Z");
const hours = (n: number) => new Date(CREATED.getTime() + n * 3_600_000);

function order(over: Partial<AbandonedOrder> = {}): AbandonedOrder {
  return {
    id: "o1",
    orderNumber: "VLV-1",
    email: "Shopper@Example.com",
    totalCents: 15900,
    createdAt: CREATED,
    abandonedEmailAt: hours(2),
    items: [{ name: "Blush Bloom", variantLabel: null, slug: "blush-bloom", quantity: 1 }],
    ...over,
  };
}

const paid = (at: Date, email = "shopper@example.com") => ({
  id: "p1",
  orderNumber: "VLV-2",
  email,
  createdAt: at,
});

describe("describeAbandoned", () => {
  it("reports a stamped order as reminded", () => {
    const { rows } = describeAbandoned([order()], [], [], hours(30));
    expect(rows[0].reminder).toBe("sent");
    expect(rows[0].recoveredBy).toBeNull();
  });

  it("separates a reminder still due from one that was missed", () => {
    const pending = order({ abandonedEmailAt: null });
    expect(describeAbandoned([pending], [], [], hours(1)).rows[0].reminder).toBe("waiting");
    expect(describeAbandoned([pending], [], [], hours(21)).rows[0].reminder).toBe("missed");
  });

  it("knows an earlier opt-out stopped the email, and a later one came from it", () => {
    const before = [{ email: "shopper@example.com", createdAt: hours(-24) }];
    const after = [{ email: "shopper@example.com", createdAt: hours(3) }];
    expect(describeAbandoned([order()], [], before, hours(30)).rows[0].reminder).toBe("opted_out");
    expect(describeAbandoned([order()], [], after, hours(30)).rows[0].reminder).toBe("sent");
  });

  it("links a later paid order, matching the email without regard to case", () => {
    const { rows } = describeAbandoned([order()], [paid(hours(5))], [], hours(30));
    expect(rows[0].recoveredBy?.orderNumber).toBe("VLV-2");
    // Paid after the reminder went out, so the reminder was still sent.
    expect(rows[0].reminder).toBe("sent");
  });

  it("marks the reminder unnecessary when they paid before it was due", () => {
    const { rows } = describeAbandoned([order()], [paid(hours(1))], [], hours(30));
    expect(rows[0].reminder).toBe("ordered_again");
  });

  it("ignores paid orders from before the checkout or long after it", () => {
    const stale = [paid(hours(-5)), paid(hours(24 * 30))];
    expect(describeAbandoned([order()], stale, [], hours(24 * 40)).rows[0].recoveredBy).toBeNull();
  });

  it("counts a product once per checkout and adds up the units", () => {
    const a = order({
      items: [
        { name: "Blush Bloom", variantLabel: "Large", slug: "blush-bloom", quantity: 2 },
        { name: "Blush Bloom", variantLabel: "Small", slug: "blush-bloom", quantity: 1 },
        { name: "Cocoa Crate", variantLabel: null, slug: "cocoa-crate", quantity: 1 },
      ],
    });
    const b = order({ id: "o2", orderNumber: "VLV-3", email: "other@example.com" });
    const { products } = describeAbandoned([a, b], [paid(hours(5))], [], hours(30));
    expect(products[0]).toMatchObject({ key: "blush-bloom", checkouts: 2, units: 4, recovered: 1 });
    expect(products[1]).toMatchObject({ key: "cocoa-crate", checkouts: 1, units: 1, recovered: 1 });
  });
});
