"use client";

import { useState, useRef } from "react";
import type { Testimonial } from "@prisma/client";
import PhotoSlot from "@/components/PhotoSlot";

const FADE_MS = 220;

function QuoteMarkIcon() {
  return (
    <svg
      viewBox="0 0 44 32"
      fill="currentColor"
      className="w-9 h-6 text-gold opacity-70"
      aria-hidden="true"
    >
      <path d="M0 32V18C0 8.4 5.2 2.4 15.6 0L17 5.2C11.6 7.2 9 11.2 9 17H17V32H0Z" />
      <path d="M24 32V18C24 8.4 29.2 2.4 39.6 0L41 5.2C35.6 7.2 33 11.2 33 17H41V32H24Z" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 12L6 8l4-4" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 12l4-4-4-4" />
    </svg>
  );
}

interface Props {
  testimonials: Testimonial[];
  center?: boolean;
}

export default function DarkTestimonialCarousel({ testimonials, center = false }: Props) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const fadeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMultiple = testimonials.length > 1;
  const current = testimonials[index];

  if (!current) return null;

  function go(nextIndex: number) {
    if (fadeTimer.current) clearTimeout(fadeTimer.current);
    setVisible(false);
    fadeTimer.current = setTimeout(() => {
      setIndex(nextIndex);
      setVisible(true);
    }, FADE_MS);
  }

  function prev() {
    go((index - 1 + testimonials.length) % testimonials.length);
  }

  function next() {
    go((index + 1) % testimonials.length);
  }

  const align = center ? "text-center" : "";
  const flexCenter = center ? "justify-center" : "";

  return (
    <div role="region" aria-label="Testimonials" className={align}>
      {/* Eyebrow */}
      <p className="text-xs font-semibold uppercase tracking-widest text-gold/80 mb-4">
        Success stories, real impact
      </p>

      {/* Opening quote mark */}
      <div className={`flex ${flexCenter}`}>
        <QuoteMarkIcon />
      </div>

      {/* Testimonial body — fixed min-height keeps the section stable across quotes of different lengths */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className={`mt-4 min-h-[260px] flex flex-col justify-center transition-opacity ease-in-out ${visible ? "opacity-100 duration-200" : "opacity-0 duration-[180ms]"}`}
      >
        <blockquote>
          <p className="text-lg desktop:text-xl font-medium text-white leading-relaxed mb-5 line-clamp-6">
            &ldquo;{current.quote}&rdquo;
          </p>
          <footer className={`flex items-center gap-3 ${flexCenter}`}>
            <PhotoSlot
              src={current.photoUrl ?? undefined}
              alt={current.photoUrl ? current.name : ""}
              variant="avatar"
              className="w-10 h-10 rounded-full shrink-0"
            />
            <p className="text-sm text-white/70 text-left">
              <span className="font-semibold text-white">{current.name}</span>
              {", "}
              {current.role}
              <span className="mx-2 text-white/25" aria-hidden="true">·</span>
              {current.route}
            </p>
          </footer>
        </blockquote>
      </div>

      {/* Controls — only when more than one testimonial */}
      {isMultiple && (
        <div className={`flex items-center gap-4 mt-6 ${flexCenter}`}>
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-9 h-9 rounded-full border border-white/30 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/50 transition-colors duration-150"
          >
            <ChevronLeftIcon />
          </button>

          <div className="flex gap-2" role="tablist" aria-label="Testimonial pagination">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1} of ${testimonials.length}`}
                onClick={() => go(i)}
                className={`w-2 h-2 rounded-full transition-colors duration-150 ${
                  i === index ? "bg-gold" : "bg-gold/30 hover:bg-gold/60"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-9 h-9 rounded-full border border-white/30 bg-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/50 transition-colors duration-150"
          >
            <ChevronRightIcon />
          </button>
        </div>
      )}
    </div>
  );
}
