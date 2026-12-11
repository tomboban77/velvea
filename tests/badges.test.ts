import { describe, expect, it } from "vitest";
import { liveBadges, NEW_BADGE_DAYS } from "@/lib/badges";

const now = new Date("2026-12-10T15:00:00Z");
const daysAgo = (d: number) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000);

describe("liveBadges", () => {
  it("adds new to a product created today", () => {
    expect(liveBadges([], daysAgo(0), now)).toEqual(["new"]);
  });

  it("keeps new up to the limit and drops it after", () => {
    expect(liveBadges([], daysAgo(NEW_BADGE_DAYS), now)).toEqual(["new"]);
    expect(liveBadges([], daysAgo(NEW_BADGE_DAYS + 0.01), now)).toEqual([]);
  });

  it("ignores a stored new badge on an old product", () => {
    expect(liveBadges(["new", "limited"], daysAgo(30), now)).toEqual(["limited"]);
  });

  it("puts new first and does not duplicate a stored one", () => {
    expect(liveBadges(["bestseller", "new"], daysAgo(2), now)).toEqual(["new", "bestseller"]);
  });

  it("accepts an ISO string and a missing list", () => {
    expect(liveBadges(null, daysAgo(1).toISOString(), now)).toEqual(["new"]);
  });
});
