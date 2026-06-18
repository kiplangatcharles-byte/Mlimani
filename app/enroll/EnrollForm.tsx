"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import pathways from "@/content/pathways.json";
import courses from "@/content/courses.json";
import PrimaryButton from "@/components/ui/PrimaryButton";
import type { EnrollPayload } from "@/app/api/enroll/route";

/*
 * Field list note (DEV-BRIEF.md Section 7 — ENROLL):
 * Only the pathway selector is confirmed by source content.
 * The remaining fields below — name, email, phone, country,
 * qualificationLevel — are the "minimum required" set named in the
 * brief as reasonable assumptions. They need explicit client sign-off
 * before this form goes live. Do not add further fields without that
 * confirmation.
 */

const QUALIFICATION_OPTIONS = [
  "Registered Nurse (RN)",
  "Bachelor of Science in Nursing (BSN)",
  "Associate Degree in Nursing (ADN)",
  "Diploma in Nursing",
  "Licensed Practical Nurse (LPN / LVN)",
  "Other",
];

interface Fields {
  pathway: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  qualificationLevel: string;
}

type FieldKey = keyof Fields;
type FormStatus = "idle" | "loading" | "success" | "error";

const EMPTY: Fields = {
  pathway: "",
  name: "",
  email: "",
  phone: "",
  country: "",
  qualificationLevel: "",
};

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getErrors(fields: Fields): Partial<Record<FieldKey, string>> {
  const errors: Partial<Record<FieldKey, string>> = {};
  if (!fields.pathway) errors.pathway = "Please select a pathway.";
  if (!fields.name.trim()) errors.name = "Name is required.";
  if (!fields.email.trim()) {
    errors.email = "Email is required.";
  } else if (!validateEmail(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!fields.phone.trim()) errors.phone = "Phone number is required.";
  if (!fields.country.trim()) errors.country = "Country is required.";
  if (!fields.qualificationLevel) errors.qualificationLevel = "Please select a qualification level.";
  return errors;
}

export default function EnrollForm() {
  const searchParams = useSearchParams();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  /* P0: Read ?pathway= or ?course= on mount and pre-select the pathway dropdown.
   * For ?course=, resolve to the course's first related_pathway since the
   * dropdown is pathway-only. */
  useEffect(() => {
    const pathwayParam = searchParams.get("pathway");
    const courseParam = searchParams.get("course");

    if (pathwayParam) {
      setFields((f) => ({ ...f, pathway: pathwayParam }));
    } else if (courseParam) {
      const course = courses.find((c) => c.slug === courseParam);
      const resolvedPathway = course?.related_pathways[0] ?? "";
      if (resolvedPathway) {
        setFields((f) => ({ ...f, pathway: resolvedPathway }));
      }
    }
  }, [searchParams]);

  const errors = getErrors(fields);
  const visibleErrors: Partial<Record<FieldKey, string>> = submitted
    ? errors
    : Object.fromEntries(
        Object.entries(errors).filter(([k]) => touched[k as FieldKey])
      );

  function set(key: FieldKey, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  function touch(key: FieldKey) {
    setTouched((t) => ({ ...t, [key]: true }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);

    if (Object.keys(errors).length > 0) return;

    setStatus("loading");
    setServerError(null);

    try {
      const payload: EnrollPayload = {
        pathway: fields.pathway,
        name: fields.name.trim(),
        email: fields.email.trim(),
        phone: fields.phone.trim(),
        country: fields.country.trim(),
        qualificationLevel: fields.qualificationLevel,
      };

      const res = await fetch("/api/enroll", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Server error");

      setStatus("success");
    } catch {
      setStatus("error");
      setServerError(
        "Something went wrong submitting your application. Please try again or contact us directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[0.75rem] border border-stroke bg-white p-8 text-center">
        <div className="mb-4 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-light">
            <svg className="h-6 w-6 text-sky" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </span>
        </div>
        <h2
          className="text-2xl font-bold text-ink mb-2"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Application received
        </h2>
        <p className="text-copy">
          Thank you — we&apos;ll be in touch shortly to discuss your pathway.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Pathway selector — confirmed field */}
      <Field
        label="Pathway"
        htmlFor="pathway"
        required
        error={visibleErrors.pathway}
      >
        <select
          id="pathway"
          value={fields.pathway}
          onChange={(e) => set("pathway", e.target.value)}
          onBlur={() => touch("pathway")}
          className={inputClass(!!visibleErrors.pathway)}
        >
          <option value="">Select your pathway</option>
          {pathways.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </Field>

      {/* ── Fields below are assumed pending client sign-off (see comment at top) ── */}
      <div className="grid grid-cols-1 tablet:grid-cols-2 gap-6">
        <Field label="Full name" htmlFor="name" required error={visibleErrors.name}>
          <input
            id="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(e) => set("name", e.target.value)}
            onBlur={() => touch("name")}
            placeholder="Your full name"
            className={inputClass(!!visibleErrors.name)}
          />
        </Field>

        <Field label="Email address" htmlFor="email" required error={visibleErrors.email}>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={() => touch("email")}
            placeholder="you@example.com"
            className={inputClass(!!visibleErrors.email)}
          />
        </Field>

        <Field label="Phone number" htmlFor="phone" required error={visibleErrors.phone}>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(e) => set("phone", e.target.value)}
            onBlur={() => touch("phone")}
            placeholder="+1 555 000 0000"
            className={inputClass(!!visibleErrors.phone)}
          />
        </Field>

        <Field label="Country of residence" htmlFor="country" required error={visibleErrors.country}>
          <input
            id="country"
            type="text"
            autoComplete="country-name"
            value={fields.country}
            onChange={(e) => set("country", e.target.value)}
            onBlur={() => touch("country")}
            placeholder="e.g. Nigeria"
            className={inputClass(!!visibleErrors.country)}
          />
        </Field>
      </div>

      <Field
        label="Qualification level"
        htmlFor="qualificationLevel"
        required
        error={visibleErrors.qualificationLevel}
      >
        <select
          id="qualificationLevel"
          value={fields.qualificationLevel}
          onChange={(e) => set("qualificationLevel", e.target.value)}
          onBlur={() => touch("qualificationLevel")}
          className={inputClass(!!visibleErrors.qualificationLevel)}
        >
          <option value="">Select your qualification</option>
          {QUALIFICATION_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </Field>

      {serverError && (
        <p className="text-sm text-red-600" role="alert">
          {serverError}
        </p>
      )}

      <PrimaryButton
        type="submit"
        disabled={status === "loading"}
        size="lg"
        className="w-full justify-center"
      >
        {status === "loading" ? "Submitting…" : "Submit application"}
      </PrimaryButton>
    </form>
  );
}

/* ── Helpers ─────────────────────────────────────────────────────────────── */

function inputClass(hasError: boolean) {
  return [
    "w-full rounded-lg border px-4 py-3 text-copy text-base",
    "focus:outline-none focus:ring-2 focus:ring-sky focus:border-transparent",
    "transition-colors duration-150",
    hasError ? "border-red-400 bg-red-50" : "border-stroke bg-white",
  ].join(" ");
}

function Field({
  label,
  htmlFor,
  required,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-sm font-medium text-ink">
        {label}
        {required && <span className="ml-1 text-sky" aria-hidden>*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
