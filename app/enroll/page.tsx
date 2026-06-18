import type { Metadata } from "next";
import { Suspense } from "react";
import EnrollForm from "./EnrollForm";

export const metadata: Metadata = {
  title: "Enroll",
  description:
    "Apply to a Mlimani pathway — select your destination, tell us about yourself, and we'll guide you from here.",
};

export default function EnrollPage() {
  return (
    <section className="bg-mist min-h-screen px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-24">
      <div className="max-w-2xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
            Enroll
          </p>
          <h1
            className="text-4xl font-bold text-ink mb-3"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Start your journey
          </h1>
          <p className="text-copy">
            Select your pathway and fill in your details — we&apos;ll be in
            touch to take it from here.
          </p>
        </div>

        {/*
         * Suspense is required because EnrollForm uses useSearchParams(),
         * which opts the component into client-side rendering.
         * The fallback renders during the initial static shell.
         */}
        <Suspense fallback={<FormSkeleton />}>
          <EnrollForm />
        </Suspense>
      </div>
    </section>
  );
}

function FormSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-14 rounded-lg bg-stroke" />
      <div className="grid grid-cols-2 gap-6">
        <div className="h-14 rounded-lg bg-stroke" />
        <div className="h-14 rounded-lg bg-stroke" />
        <div className="h-14 rounded-lg bg-stroke" />
        <div className="h-14 rounded-lg bg-stroke" />
      </div>
      <div className="h-14 rounded-lg bg-stroke" />
      <div className="h-14 rounded-lg bg-stroke" />
    </div>
  );
}
