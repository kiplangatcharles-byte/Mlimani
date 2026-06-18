"use client";

import { useActionState, useEffect, useRef } from "react";
import type { FormState } from "./actions";
import type { Job } from "@prisma/client";

const field = "w-full rounded border border-stroke bg-white px-3 py-2 text-sm text-copy focus:outline-none focus:ring-2 focus:ring-sky focus:border-transparent transition-colors";

interface JobFormProps {
  action: (prev: FormState, data: FormData) => Promise<FormState>;
  job?: Job;
  onCancel?: () => void;
  submitLabel: string;
}

export default function JobForm({ action, job, onCancel, submitLabel }: JobFormProps) {
  const [state, dispatch, pending] = useActionState(action, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success && !job) {
      formRef.current?.reset();
    }
  }, [state.success, job]);

  return (
    <form ref={formRef} action={dispatch} className="space-y-4">
      {job && <input type="hidden" name="id" value={job.id} />}

      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor={`title-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Title
          </label>
          <input
            id={`title-${job?.id ?? "new"}`}
            name="title"
            type="text"
            required
            defaultValue={job?.title}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`location-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Location
          </label>
          <input
            id={`location-${job?.id ?? "new"}`}
            name="location"
            type="text"
            required
            placeholder="e.g. Nairobi, Kenya · Remote"
            defaultValue={job?.location}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`employmentType-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Employment Type
          </label>
          <input
            id={`employmentType-${job?.id ?? "new"}`}
            name="employmentType"
            type="text"
            required
            placeholder="e.g. Full-time, Contract, Part-time"
            defaultValue={job?.employmentType}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`pay-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Pay
          </label>
          <input
            id={`pay-${job?.id ?? "new"}`}
            name="pay"
            type="text"
            required
            placeholder="e.g. KES 80,000 / month · KES 60k–80k / month · Negotiable"
            defaultValue={job?.pay}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`industry-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Industry <span className="normal-case font-normal">(optional)</span>
          </label>
          <input
            id={`industry-${job?.id ?? "new"}`}
            name="industry"
            type="text"
            placeholder="e.g. Healthcare, Nursing"
            defaultValue={job?.industry ?? ""}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`department-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Department <span className="normal-case font-normal">(optional)</span>
          </label>
          <input
            id={`department-${job?.id ?? "new"}`}
            name="department"
            type="text"
            placeholder="e.g. Clinical, Operations"
            defaultValue={job?.department ?? ""}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`workModel-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Work model <span className="normal-case font-normal">(optional)</span>
          </label>
          <input
            id={`workModel-${job?.id ?? "new"}`}
            name="workModel"
            type="text"
            placeholder="e.g. Remote, Hybrid, On-site"
            defaultValue={job?.workModel ?? ""}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={`experienceLevel-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
            Experience level <span className="normal-case font-normal">(optional)</span>
          </label>
          <input
            id={`experienceLevel-${job?.id ?? "new"}`}
            name="experienceLevel"
            type="text"
            placeholder="e.g. 0-2 years, 3-5 years"
            defaultValue={job?.experienceLevel ?? ""}
            className={field}
          />
        </div>

        <div className="flex flex-col gap-3 justify-end">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              name="registrationRequired"
              type="checkbox"
              defaultChecked={job?.registrationRequired ?? false}
              className="w-4 h-4 rounded border-stroke text-sky focus:ring-sky"
            />
            <span className="text-xs font-semibold uppercase tracking-wide text-sub">
              Registration required
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              name="visaSponsorship"
              type="checkbox"
              defaultChecked={job?.visaSponsorship ?? false}
              className="w-4 h-4 rounded border-stroke text-sky focus:ring-sky"
            />
            <span className="text-xs font-semibold uppercase tracking-wide text-sub">
              Visa sponsorship available
            </span>
          </label>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`description-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
          Description <span className="normal-case font-normal text-sub">(use <code>- item</code> for bullet points)</span>
        </label>
        <textarea
          id={`description-${job?.id ?? "new"}`}
          name="description"
          required
          rows={5}
          defaultValue={job?.description}
          className={field + " resize-y"}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={`link-${job?.id ?? "new"}`} className="text-xs font-semibold uppercase tracking-wide text-sub">
          Application link <span className="normal-case font-normal text-sub">(optional)</span>
        </label>
        <input
          id={`link-${job?.id ?? "new"}`}
          name="link"
          type="url"
          placeholder="https://…"
          defaultValue={job?.link ?? ""}
          className={field}
        />
      </div>

      {state.error && (
        <p className="text-xs text-red-600" role="alert">{state.error}</p>
      )}
      {state.success && !job && (
        <p className="text-xs text-green-700" role="status">Job created.</p>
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
