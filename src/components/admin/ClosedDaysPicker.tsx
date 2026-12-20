"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { storeYmd } from "@/lib/dates";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const pad = (n: number) => String(n).padStart(2, "0");

// Everything here works on "YYYY-MM-DD" strings and UTC arithmetic. A closed
// day is a Toronto calendar day, not an instant, so going through local-time
// Date objects would shift it by one for an admin in another time zone.
function label(ymd: string, opts: Intl.DateTimeFormatOptions): string {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Intl.DateTimeFormat("en-CA", { ...opts, timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d))
  );
}

/**
 * Click-to-toggle calendar for the days the studio is closed.
 *
 * It replaced a text box that took one YYYY-MM-DD per line: a mistyped line
 * was silently not saved, and nothing showed which weekday a date fell on.
 */
export function ClosedDaysPicker({
  value,
  onChange,
}: {
  value: string[];
  onChange: (dates: string[]) => void;
}) {
  const today = storeYmd();
  const [view, setView] = useState(() => {
    const [y, m] = today.split("-").map(Number);
    return { y, m };
  });

  const selected = new Set(value);
  const upcoming = value.filter((d) => d >= today).sort();

  // Days already gone are dropped on the next edit: they no longer affect any
  // booking, and the saved list is capped (actions/admin.ts).
  function toggle(ymd: string) {
    const next = new Set(upcoming);
    if (next.has(ymd)) next.delete(ymd);
    else next.add(ymd);
    onChange([...next].sort());
  }

  function shift(by: number) {
    setView(({ y, m }) => {
      const i = y * 12 + (m - 1) + by;
      return { y: Math.floor(i / 12), m: (i % 12) + 1 };
    });
  }

  const { y, m } = view;
  const monthKey = `${y}-${pad(m)}`;
  const daysInMonth = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const offset = new Date(Date.UTC(y, m - 1, 1)).getUTCDay();
  const atCurrentMonth = monthKey <= today.slice(0, 7);

  return (
    <div className="grid gap-6 sm:grid-cols-[18rem_1fr]">
      <div className="rounded-xl border border-line bg-shell p-3">
        <div className="mb-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => shift(-1)}
            disabled={atCurrentMonth}
            aria-label="Previous month"
            className="rounded-full p-1.5 text-ink hover:bg-lilac disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-sm font-semibold text-ink">
            {label(`${monthKey}-01`, { month: "long", year: "numeric" })}
          </span>
          <button
            type="button"
            onClick={() => shift(1)}
            aria-label="Next month"
            className="rounded-full p-1.5 text-ink hover:bg-lilac"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center">
          {WEEKDAYS.map((w) => (
            <span key={w} className="py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-muted">
              {w}
            </span>
          ))}
          {Array.from({ length: offset }, (_, i) => (
            <span key={`pad-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const ymd = `${monthKey}-${pad(i + 1)}`;
            const on = selected.has(ymd);
            const past = ymd < today;
            return (
              <button
                key={ymd}
                type="button"
                disabled={past}
                onClick={() => toggle(ymd)}
                aria-pressed={on}
                aria-label={label(ymd, { dateStyle: "full" })}
                className={cn(
                  "aspect-square rounded-full text-sm transition-colors",
                  on ? "bg-violet font-semibold text-white" : "text-ink hover:bg-lilac",
                  past && "cursor-not-allowed opacity-30 hover:bg-transparent",
                  ymd === today && !on && "ring-1 ring-violet"
                )}
              >
                {i + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="text-sm font-medium text-ink">
          {upcoming.length === 0
            ? "No closed days set"
            : `${upcoming.length} closed ${upcoming.length === 1 ? "day" : "days"}`}
        </p>
        {upcoming.length === 0 ? (
          <p className="mt-1 text-xs text-muted">Click a day on the calendar to close it.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2">
            {upcoming.map((ymd) => (
              <li key={ymd}>
                <button
                  type="button"
                  onClick={() => toggle(ymd)}
                  title="Remove"
                  className="flex items-center gap-1.5 rounded-full border border-line bg-lilac px-3 py-1 text-xs font-medium text-ink hover:border-line-strong"
                >
                  {label(ymd, { weekday: "short", month: "short", day: "numeric", year: "numeric" })}
                  <X className="h-3 w-3 text-muted" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
