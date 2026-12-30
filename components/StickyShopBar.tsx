"use client";

import { useEffect, useState } from "react";

/**
 * The phone bar that keeps the way to the shops in reach. It appears once the
 * title's own "Shop the pieces" button has scrolled away and goes again near
 * the bottom of the page, where the footer and sign-up sit. Phones only: on a
 * wide screen the pieces are never far away.
 */
export default function StickyShopBar({
  money,
  href,
  count,
}: {
  money?: string;
  href: string;
  count: number;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 900;
      // "Make it your list" (OurList.tsx) has a total of its own, so the bar
      // keeps out of the way while it is on screen: two totals would confuse.
      const list = document.getElementById("our-list")?.getBoundingClientRect();
      const onList = Boolean(list && list.top < window.innerHeight && list.bottom > 0);
      setShow(y > 520 && !nearEnd && !onList);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`lg:hidden fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 ${show ? "translate-y-0" : "translate-y-[140%]"}`}
    >
      <div className="flex items-center justify-between gap-3 rounded-pill bg-ink text-cream pl-5 pr-1.5 py-1.5 shadow-[0_14px_34px_-14px_rgba(38,36,32,0.7)]">
        <span className="font-display text-[17px] font-semibold truncate">{money ?? `${count} pieces`}</span>
        <a
          href={href}
          tabIndex={show ? 0 : -1}
          className="shrink-0 font-display font-semibold text-[15px] px-5 py-2.5 rounded-pill bg-pop-sun text-ink"
        >
          Shop this look &darr;
        </a>
      </div>
    </div>
  );
}
