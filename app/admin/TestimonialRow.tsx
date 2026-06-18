"use client";

import { useState, useTransition } from "react";
import type { Testimonial } from "@prisma/client";
import { updateTestimonial, deleteTestimonial } from "./actions";
import TestimonialForm from "./TestimonialForm";

export default function TestimonialRow({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  const [editing, setEditing] = useState(false);
  const [deleting, startDelete] = useTransition();

  if (editing) {
    return (
      <li className="border border-sky rounded-lg p-4 bg-white">
        <TestimonialForm
          action={async (prev, data) => {
            const result = await updateTestimonial(prev, data);
            if (result.success) setEditing(false);
            return result;
          }}
          testimonial={testimonial}
          onCancel={() => setEditing(false)}
          submitLabel="Save changes"
        />
      </li>
    );
  }

  return (
    <li className="border border-stroke rounded-lg p-4 bg-white flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <span className="text-sm font-semibold text-ink">{testimonial.name}</span>
          <span className="inline-flex items-center rounded-full bg-gold-light px-2 py-0.5 text-xs text-ink">
            {testimonial.role}
          </span>
          <span className="text-xs text-sub">{testimonial.route}</span>
        </div>
        <p className="text-sm text-copy line-clamp-2 italic">
          &ldquo;{testimonial.quote}&rdquo;
        </p>
        {testimonial.photoUrl && (
          <p className="text-xs text-sub mt-1 truncate">
            Photo: {testimonial.photoUrl}
          </p>
        )}
      </div>

      <div className="flex-shrink-0 flex items-center gap-2">
        <button
          onClick={() => setEditing(true)}
          className="text-xs font-medium text-sky hover:underline"
        >
          Edit
        </button>
        <span className="text-stroke select-none">·</span>
        <button
          onClick={() => startDelete(() => deleteTestimonial(testimonial.id))}
          disabled={deleting}
          className="text-xs font-medium text-red-600 hover:underline disabled:opacity-50"
        >
          {deleting ? "Deleting…" : "Delete"}
        </button>
      </div>
    </li>
  );
}
