"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import PathwayCard from "@/components/PathwayCard";

// Preserves the per-pathway accent styling that was previously derived from groups.
const ACCENT: Record<string, "sky" | "gold" | "gray"> = {
  "nclex-usa":         "sky",
  "nclex-canada":      "sky",
  "nmc-uk":            "sky",
  "aurn-program":      "sky",
  "ireland-rn":        "sky",
  "new-zealand-rn":    "sky",
  "germany-nursing":   "gray",
  "pflege-ausbildung": "gray",
  "dha-dubai":         "gold",
  "doh-abu-dhabi":     "gold",
  "moh-uae":           "gold",
  "moph-qatar":        "gold",
  "scfhs-ksa":         "gold",
};

interface Pathway {
  name: string;
  slug: string;
  countryCode: string;
  steps: string[];
  cta_label: string;
}

interface Props {
  pathways: Pathway[];
}

function ChevronLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

export default function PathwayCarousel({ pathways }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  // Pointer-drag state
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

  const syncButtons = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    syncButtons();
    el.addEventListener("scroll", syncButtons, { passive: true });
    const ro = new ResizeObserver(syncButtons);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", syncButtons);
      ro.disconnect();
    };
  }, [syncButtons]);

  function slide(dir: 1 | -1) {
    const el = trackRef.current;
    if (!el) return;
    // Measure card width from the first card element; fall back to 85% of visible width.
    const firstCard = el.querySelector<HTMLElement>(".pathway-card-slot");
    const step = firstCard ? firstCard.offsetWidth + 20 : el.clientWidth * 0.87;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  function onPointerDown(e: React.PointerEvent<HTMLDivElement>) {
    isDragging.current = true;
    dragStartX.current = e.clientX;
    dragScrollLeft.current = e.currentTarget.scrollLeft;
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.style.scrollBehavior = "auto";
    e.currentTarget.style.cursor = "grabbing";
  }

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging.current) return;
    e.currentTarget.scrollLeft = dragScrollLeft.current + (dragStartX.current - e.clientX);
  }

  function onPointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!isDragging.current) return;
    isDragging.current = false;
    e.currentTarget.style.scrollBehavior = "";
    e.currentTarget.style.cursor = "";
  }

  const btnClass =
    "w-10 h-10 rounded-full bg-white border border-stroke shadow-sm flex items-center justify-center text-ink " +
    "hover:bg-sky-light hover:border-sky hover:text-sky transition-all duration-150 " +
    "disabled:opacity-30 disabled:cursor-not-allowed";

  return (
    <div>
      {/* Arrow controls — visible on tablet+; mobile users swipe */}
      <div className="hidden tablet:flex justify-end gap-2 mb-5">
        <button onClick={() => slide(-1)} disabled={!canPrev} aria-label="Previous pathways" className={btnClass}>
          <ChevronLeftIcon />
        </button>
        <button onClick={() => slide(1)}  disabled={!canNext} aria-label="Next pathways"     className={btnClass}>
          <ChevronRightIcon />
        </button>
      </div>

      {/* Scroll track */}
      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory cursor-grab select-none pb-3 [&::-webkit-scrollbar]:hidden"
        style={{ scrollbarWidth: "none" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {pathways.map((pathway) => (
          <div
            key={pathway.slug}
            className="pathway-card-slot shrink-0 snap-start w-[82%] tablet:w-[calc(50%-10px)] desktop:w-[calc(33.333%-14px)]"
          >
            <PathwayCard
              name={pathway.name}
              slug={pathway.slug}
              countryCode={pathway.countryCode}
              steps={pathway.steps}
              ctaLabel={pathway.cta_label}
              accentColor={ACCENT[pathway.slug] ?? "sky"}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
