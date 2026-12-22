"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * In-page navigation for /corporate. The page runs to ten sections, and a
 * buyer who comes back to forward the bulk form or re-read the FAQ should not
 * have to scroll for it.
 *
 * Sticks under the site header: the mobile brand bar is 64px tall and the
 * desktop category bar 52px (see Header.tsx), hence the two `top` offsets.
 * Sections targeted from here need a matching scroll margin (SECTION_ANCHOR
 * in the page) or their heading lands underneath both bars.
 */
export function SectionNav({
  items,
  label,
  children,
}: {
  items: { id: string; label: string }[];
  label: string;
  children?: React.ReactNode;
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    // A thin band a third of the way down the viewport: whichever section is
    // crossing it is the one being read.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label={label} className="sticky top-16 z-30 border-b border-line bg-white/95 backdrop-blur lg:top-[52px]">
      <div className="container-x flex items-center gap-6">
        {/* .tabs draws its own rule; the bar already has one. */}
        <div className="tabs min-w-0 flex-1" style={{ borderBottom: 0 }}>
          {items.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={cn("tab text-[0.92rem]", active === item.id && "is-active")}
            >
              {item.label}
            </a>
          ))}
        </div>
        {children && <div className="hidden shrink-0 py-2 md:block">{children}</div>}
      </div>
    </nav>
  );
}
