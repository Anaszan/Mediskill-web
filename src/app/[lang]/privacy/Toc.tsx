"use client";

import { useEffect, useRef, useState } from "react";

/** Table of contents (a direct child of the page grid, so it stays stuck for the whole policy; 82px = header height) for /privacy: a sticky column on wide screens, a sideways-scrolling bar on phones.
    Highlights the section being read, whether reached by clicking here or by scrolling. */
export function Toc({ label, items }: { label: string; items: { id: string; text: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const bar = useRef<HTMLOListElement>(null);

  useEffect(() => {
    // Being read = the last section whose top has passed a third of the way down the screen.
    // At the very bottom the last section wins, even when it is too short to reach that line.
    let frame = 0;
    function update() {
      frame = 0;
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let current = items[0]?.id;
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && (atEnd || el.getBoundingClientRect().top <= innerHeight * 0.3)) current = id;
      }
      setActive(current);
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => { removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [items]);

  // Phone bar: keep the highlighted link in view (scroll only the bar, never the page).
  useEffect(() => {
    const list = bar.current;
    const link = list?.querySelector<HTMLElement>(`[href="#${active}"]`);
    if (list && link && list.scrollWidth > list.clientWidth) list.scrollTo({ left: link.offsetLeft - 16, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={label} className="sticky top-[82px] z-20 -mx-4 min-w-0 self-start border-b border-line bg-bg/90 px-4 py-2 backdrop-blur md:-mx-12 lg:top-28 lg:mx-0 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
      <p className="hidden pb-3 text-[0.8125rem] font-semibold text-soft lg:block">{label}</p>
      <ol ref={bar} className="flex gap-1 overflow-x-auto [scrollbar-width:none] lg:grid lg:overflow-visible">
        {items.map(({ id, text }) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              onClick={() => setActive(id)}
              aria-current={id === active ? "location" : undefined}
              className={`block rounded-lg border px-3 py-2 text-sm whitespace-nowrap no-underline transition lg:whitespace-normal ${
                id === active ? "border-[#FDA85A]/40 bg-orange-tint font-semibold text-[#FDA85A]" : "border-transparent text-soft hover:text-ink"
              }`}
            >
              {text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
