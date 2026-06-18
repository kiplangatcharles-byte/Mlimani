"use client";

import { useState } from "react";
import type { Testimonial } from "@prisma/client";
import PhotoSlot from "@/components/PhotoSlot";

function QuoteMarkIcon() {
  return (
    <svg
      viewBox="0 0 44 32"
      fill="currentColor"
      className="w-11 h-8 text-gold opacity-70 mx-auto"
      aria-hidden="true"
    >
      {/* Two opening-quote shapes */}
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
}

export default function TestimonialCarousel({ testimonials }: Props) {
  const [index, setIndex] = useState(0);
  const isMultiple = testimonials.length > 1;
  const current = testimonials[index];

  if (!current) return null;

  function prev() {
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  }

  function next() {
    setIndex((i) => (i + 1) % testimonials.length);
  }

  return (
    <div
      className="max-w-3xl mx-auto text-center"
      role="region"
      aria-label="Testimonials"
    >
      {/* Gold quote mark */}
      <QuoteMarkIcon />

      {/* Testimonial body — key forces remount so screen-reader live region fires */}
      <div key={current.id} className="mt-6">
        <blockquote>
          <p className="text-xl desktop:text-2xl font-medium text-ink leading-relaxed mb-8">
            &ldquo;{current.quote}&rdquo;
          </p>
          <footer>
            <PhotoSlot
              src={current.photoUrl ?? undefined}
              alt={current.photoUrl ? current.name : ""}
              variant="avatar"
              className="w-16 h-16 rounded-full mx-auto mb-4"
            />
            <p className="text-sm text-sub">
              <span className="font-semibold text-copy">{current.name}</span>
              {", "}
              {current.role}
              <span className="mx-2 text-stroke" aria-hidden="true">·</span>
              {current.route}
            </p>
          </footer>
        </blockquote>
      </div>

      {/* Controls — only when more than one testimonial */}
      {isMultiple && (
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-9 h-9 rounded-full border border-stroke bg-white flex items-center justify-center text-copy hover:text-sky hover:border-sky transition-colors duration-150"
          >
            <ChevronLeftIcon />
          </button>

          {/* Pagination dots */}
          <div className="flex gap-2" role="tablist" aria-label="Testimonial pagination">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1} of ${testimonials.length}`}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors duration-150 ${
                  i === index ? "bg-gold" : "bg-gold/30 hover:bg-gold/60"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-9 h-9 rounded-full border border-stroke bg-white flex items-center justify-center text-copy hover:text-sky hover:border-sky transition-colors duration-150"
          >
            <ChevronRightIcon />
          </button>
        </div>
      )}
    </div>
  );
}
