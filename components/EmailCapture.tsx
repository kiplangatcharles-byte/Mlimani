"use client";

import { useState } from "react";
import PrimaryButton from "@/components/ui/PrimaryButton";
import type { LeadCapturePayload } from "@/app/api/lead-capture/route";

interface EmailCaptureProps {
  source: LeadCapturePayload["source"];
  submitLabel?: string;
  /** Pass "light" when the form sits on a white/mist background */
  inputVariant?: "light" | "dark";
}

type Status = "idle" | "loading" | "success" | "error";

export default function EmailCapture({
  source,
  submitLabel = "Get started",
  inputVariant = "dark",
}: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const emailError =
    touched && !email.trim()
      ? "Email is required."
      : touched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? "Please enter a valid email address."
      : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/lead-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source } satisfies LeadCapturePayload),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className={`text-sm font-medium ${inputVariant === "dark" ? "text-white" : "text-sky"}`}>
        ✓ You&apos;re on the list — we&apos;ll be in touch.
      </p>
    );
  }

  const inputClass = [
    "flex-1 px-4 py-3 rounded-lg text-ink text-base border focus:outline-none focus:ring-2 focus:ring-sky focus:border-transparent transition-colors duration-150",
    emailError ? "border-red-400 bg-red-50" : "border-stroke bg-white",
  ].join(" ");

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col tablet:flex-row gap-3">
        <div className="flex-1 flex flex-col gap-1.5">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            placeholder="Your email address"
            aria-label="Email address"
            aria-describedby={emailError ? "email-error" : undefined}
            className={inputClass}
          />
          {emailError && (
            <p id="email-error" className="text-xs text-red-400" role="alert">
              {emailError}
            </p>
          )}
        </div>
        <PrimaryButton
          type="submit"
          disabled={status === "loading"}
          className="self-start tablet:self-auto"
        >
          {status === "loading" ? "Submitting…" : submitLabel}
        </PrimaryButton>
      </div>
      {status === "error" && (
        <p className={`mt-2 text-xs ${inputVariant === "dark" ? "text-red-300" : "text-red-600"}`} role="alert">
          Something went wrong — please try again.
        </p>
      )}
    </form>
  );
}
