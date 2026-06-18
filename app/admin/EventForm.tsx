"use client";

import { useActionState, useEffect, useRef } from "react";
import type { FormState } from "./actions";
import type { Event } from "@prisma/client";

const field = "w-full rounded border border-stroke bg-white px-3 py-2 text-sm text-copy focus:outline-none focus:ring-2 focus:ring-sky focus:border-transparent transition-colors";

const COUNTRY_OPTIONS = [
  { code: "US", label: "US — United States" },
  { code: "CA", label: "CA — Canada" },
  { code: "GB", label: "GB — United Kingdom" },
  { code: "IE", label: "IE — Ireland" },
  { code: "AU", label: "AU — Australia" },
  { code: "NZ", label: "NZ — New Zealand" },
  { code: "DE", label: "DE — Germany" },
  { code: "AE", label: "AE — UAE" },
  { code: "QA", label: "QA — Qatar" },
  { code: "SA", label: "SA — Saudi Arabia" },
];

interface EventFormProps {
  action: (prev: FormState, data: FormData) => Promise<FormState>;
  event?: Event;       // present when editing
  onCancel?: () => void;
  submitLabel: string;
}

export default function EventForm({ action, event, onCancel, submitLabel }: EventFormProps) {
  const [state, dispatch, pending] = useActionState(action, {});
  const formRef = useRef<HTMLFormElement>(null);

  // Reset form after a successful create (not edit — stay open after create)
  useEffect(() => {
    if (state.success && !event) {
      formRef.current?.reset();
    }
  }, [state.success, event]);

  // Format stored UTC datetime back to datetime-local value (YYYY-MM-DDTHH:MM)
  const defaultDate = event?.date
    ? new Date(event.date).toISOString().slice(0, 16)
    : "";

  return (
    <form ref={formRef} action={dispatch} className="space-y-4">
      {event && <input type="hidden" name="id" value={event.id} />}

      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor={`title-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Title
          </label>
          <input
            id={`title-${event?.id ?? "new"}`}
            name="title"
            type="text"
            required
            defaultValue={event?.title}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`date-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Date &amp; Time <span className="normal-case font-normal text-sub">(UTC)</span>
          </label>
          <input
            id={`date-${event?.id ?? "new"}`}
            name="date"
            type="datetime-local"
            required
            defaultValue={defaultDate}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`countryCode-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Country <span className="normal-case font-normal text-sub">(optional — shows flag on card)</span>
          </label>
          <select
            id={`countryCode-${event?.id ?? "new"}`}
            name="countryCode"
            defaultValue={event?.countryCode ?? ""}
            className={field}
          >
            <option value="">No specific country</option>
            {COUNTRY_OPTIONS.map(({ code, label }) => (
              <option key={code} value={code}>{label}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`audience-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Audience <span className="normal-case font-normal text-sub">(optional)</span>
          </label>
          <input
            id={`audience-${event?.id ?? "new"}`}
            name="audience"
            type="text"
            placeholder="e.g. RNs preparing for NCLEX-RN"
            defaultValue={event?.audience ?? ""}
            className={field}
          />
        </div>

      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`description-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
          Description
        </label>
        <textarea
          id={`description-${event?.id ?? "new"}`}
          name="description"
          required
          rows={3}
          defaultValue={event?.description}
          className={field + " resize-y"}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`keyTakeaways-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
          Key takeaways <span className="normal-case font-normal text-sub">(optional — one per line, shown as bullet list)</span>
        </label>
        <textarea
          id={`keyTakeaways-${event?.id ?? "new"}`}
          name="keyTakeaways"
          rows={4}
          placeholder={"Understand NCLEX-RN question formats\nBuild a 90-day study plan\nAvoid common fail triggers"}
          defaultValue={event?.keyTakeaways ?? ""}
          className={field + " resize-y"}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`link-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
          Link <span className="normal-case font-normal text-sub">(optional — registration or more-info URL)</span>
        </label>
        <input
          id={`link-${event?.id ?? "new"}`}
          name="link"
          type="url"
          placeholder="https://…"
          defaultValue={event?.link ?? ""}
          className={field}
        />
      </div>

      {/* ── Speaker (optional section) ─────────────────────────────────── */}
      <div className="border-t border-stroke pt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-sub mb-3">
          Speaker <span className="normal-case font-normal">(optional — only renders on public page if name is filled in)</span>
        </p>
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor={`speakerName-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
              Name
            </label>
            <input
              id={`speakerName-${event?.id ?? "new"}`}
              name="speakerName"
              type="text"
              placeholder="Dr. Jane Kimani"
              defaultValue={event?.speakerName ?? ""}
              className={field}
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor={`speakerTitle-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
              Title / Role
            </label>
            <input
              id={`speakerTitle-${event?.id ?? "new"}`}
              name="speakerTitle"
              type="text"
              placeholder="NCLEX Coach & Clinical Instructor"
              defaultValue={event?.speakerTitle ?? ""}
              className={field}
            />
          </div>

          <div className="flex flex-col gap-1 tablet:col-span-2">
            <label htmlFor={`speakerPhotoUrl-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
              Photo URL
            </label>
            <input
              id={`speakerPhotoUrl-${event?.id ?? "new"}`}
              name="speakerPhotoUrl"
              type="url"
              placeholder="https://…"
              defaultValue={event?.speakerPhotoUrl ?? ""}
              className={field}
            />
          </div>

          <div className="flex flex-col gap-1 tablet:col-span-2">
            <label htmlFor={`speakerBio-${event?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
              Bio
            </label>
            <textarea
              id={`speakerBio-${event?.id ?? "new"}`}
              name="speakerBio"
              rows={3}
              placeholder="Brief paragraph about the speaker's background and expertise…"
              defaultValue={event?.speakerBio ?? ""}
              className={field + " resize-y"}
            />
          </div>
        </div>
      </div>

      {state.error && (
        <p className="text-xs text-red-600" role="alert">{state.error}</p>
      )}
      {state.success && !event && (
        <p className="text-xs text-green-700" role="status">Webinar created.</p>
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
