import type { Metadata } from "next";
import { auth, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { createEvent, createJob, createTestimonial } from "./actions";
import EventRow from "./EventRow";
import EventForm from "./EventForm";
import JobRow from "./JobRow";
import JobForm from "./JobForm";
import TestimonialRow from "./TestimonialRow";
import TestimonialForm from "./TestimonialForm";

export const metadata: Metadata = { title: "Dashboard" };

export default async function AdminDashboard() {
  const [session, events, jobs, testimonials] = await Promise.all([
    auth(),
    prisma.event.findMany({ orderBy: { date: "asc" } }),
    prisma.job.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.testimonial.findMany({ orderBy: { createdAt: "asc" } }),
  ]);

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 space-y-10">

      {/* ── Top bar ──────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-ink" style={{ fontFamily: "var(--font-heading)" }}>
            Mlimani Admin
          </h1>
          <p className="text-xs text-sub mt-0.5">
            Signed in as <span className="text-ink">{session?.user?.email}</span>
          </p>
        </div>
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/admin/login" });
          }}
        >
          <button
            type="submit"
            className="rounded border border-stroke px-3 py-1.5 text-xs font-medium text-sub hover:text-ink hover:border-ink transition-colors"
          >
            Sign out
          </button>
        </form>
      </div>

      {/* ── Webinars list ─────────────────────────────────────────────────── */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-sub mb-3">
          Webinars ({events.length})
        </h2>

        {events.length === 0 ? (
          <p className="text-sm text-sub border border-dashed border-stroke rounded-lg px-4 py-8 text-center">
            No webinars yet — create one below.
          </p>
        ) : (
          <ul className="space-y-2">
            {events.map((event) => (
              <EventRow key={event.id} event={event} />
            ))}
          </ul>
        )}
      </section>

      {/* ── Create webinar ────────────────────────────────────────────────── */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-sub mb-3">
          Create webinar
        </h2>
        <div className="border border-stroke rounded-lg p-5 bg-white">
          <EventForm action={createEvent} submitLabel="Create webinar" />
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────────────────── */}
      <hr className="border-stroke" />

      {/* ── Jobs list ────────────────────────────────────────────────────── */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-sub mb-3">
          Jobs ({jobs.length})
        </h2>

        {jobs.length === 0 ? (
          <p className="text-sm text-sub border border-dashed border-stroke rounded-lg px-4 py-8 text-center">
            No jobs yet — create one below.
          </p>
        ) : (
          <ul className="space-y-2">
            {jobs.map((job) => (
              <JobRow key={job.id} job={job} />
            ))}
          </ul>
        )}
      </section>

      {/* ── Create job ───────────────────────────────────────────────────── */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-sub mb-3">
          Create job
        </h2>
        <div className="border border-stroke rounded-lg p-5 bg-white">
          <JobForm action={createJob} submitLabel="Create job" />
        </div>
      </section>

      {/* ── Divider ──────────────────────────────────────────────────────── */}
      <hr className="border-stroke" />

      {/* ── Testimonials list ────────────────────────────────────────────── */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-sub mb-3">
          Testimonials ({testimonials.length})
        </h2>

        {testimonials.length === 0 ? (
          <p className="text-sm text-sub border border-dashed border-stroke rounded-lg px-4 py-8 text-center">
            No testimonials yet — create one below.
          </p>
        ) : (
          <ul className="space-y-2">
            {testimonials.map((t) => (
              <TestimonialRow key={t.id} testimonial={t} />
            ))}
          </ul>
        )}
      </section>

      {/* ── Create testimonial ───────────────────────────────────────────── */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-wide text-sub mb-3">
          Create testimonial
        </h2>
        <div className="border border-stroke rounded-lg p-5 bg-white">
          <TestimonialForm action={createTestimonial} submitLabel="Create testimonial" />
        </div>
      </section>

    </main>
  );
}
