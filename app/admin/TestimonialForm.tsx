"use client";

import { useActionState, useEffect, useRef } from "react";
import type { FormState } from "./actions";
import type { Testimonial } from "@prisma/client";

const field =
  "w-full rounded border border-stroke bg-white px-3 py-2 text-sm text-copy focus:outline-none focus:ring-2 focus:ring-sky focus:border-transparent transition-colors";

interface TestimonialFormProps {
  action: (prev: FormState, data: FormData) => Promise<FormState>;
  testimonial?: Testimonial;
  onCancel?: () => void;
  submitLabel: string;
}

export default function TestimonialForm({
  action,
  testimonial,
  onCancel,
  submitLabel,
}: TestimonialFormProps) {
  const [state, dispatch, pending] = useActionState(action, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success && !testimonial) {
      formRef.current?.reset();
    }
  }, [state.success, testimonial]);

  return (
    <form ref={formRef} action={dispatch} className="space-y-4">
      {testimonial && <input type="hidden" name="id" value={testimonial.id} />}

      <div className="flex flex-col gap-1">
        <label
          htmlFor={`quote-${testimonial?.id ?? "new"}`}
          className="text-xs font-semibold uppercase tracking-wide text-sub"
        >
          Quote
        </label>
        <textarea
          id={`quote-${testimonial?.id ?? "new"}`}
          name="quote"
          required
          rows={3}
          defaultValue={testimonial?.quote}
          className={field + " resize-y"}
        />
      </div>

      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label
            htmlFor={`name-${testimonial?.id ?? "new"}`}
            className="text-xs font-semibold uppercase tracking-wide text-sub"
          >
            Name
          </label>
          <input
            id={`name-${testimonial?.id ?? "new"}`}
            name="name"
            type="text"
            required
            defaultValue={testimonial?.name}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor={`role-${testimonial?.id ?? "new"}`}
            className="text-xs font-semibold uppercase tracking-wide text-sub"
          >
            Role
          </label>
          <input
            id={`role-${testimonial?.id ?? "new"}`}
            name="role"
            type="text"
            required
            placeholder="e.g. Registered Nurse"
            defaultValue={testimonial?.role}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor={`route-${testimonial?.id ?? "new"}`}
            className="text-xs font-semibold uppercase tracking-wide text-sub"
          >
            Route
          </label>
          <input
            id={`route-${testimonial?.id ?? "new"}`}
            name="route"
            type="text"
            required
            placeholder="e.g. Lagos → Manchester"
            defaultValue={testimonial?.route}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor={`photoUrl-${testimonial?.id ?? "new"}`}
            className="text-xs font-semibold uppercase tracking-wide text-sub"
          >
            Photo URL{" "}
            <span className="normal-case font-normal text-sub">(optional)</span>
          </label>
          <input
            id={`photoUrl-${testimonial?.id ?? "new"}`}
            name="photoUrl"
            type="url"
            placeholder="https://…"
            defaultValue={testimonial?.photoUrl ?? ""}
            className={field}
          />
        </div>
      </div>

      {state.error && (
        <p className="text-xs text-red-600" role="alert">
          {state.error}
        </p>
      )}
      {state.success && !testimonial && (
        <p className="text-xs text-green-700" role="status">
          Testimonial created.
        </p>
      )}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-sky px-4 py-2 text-sm font-semibold text-white hover:bg-[#085fa3] disabled:opacity-50 transition-colors"
        >
          {pending ? "Saving…" : submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="text-sm text-sub hover:text-ink transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
