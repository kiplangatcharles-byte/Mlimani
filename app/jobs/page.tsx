import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Jobs",
  description: "Open positions at Mlimani — join us in building clear pathways for healthcare professionals around the world.",
};

function PinIcon() {
  return (
    <svg className="w-4 h-4 shrink-0 text-sub" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 1.5a4.5 4.5 0 014.5 4.5c0 3.5-4.5 8.5-4.5 8.5S3.5 9.5 3.5 6A4.5 4.5 0 018 1.5z" />
      <circle cx="8" cy="6" r="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MoneyIcon() {
  return (
    <svg className="w-4 h-4 shrink-0 text-sub" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <rect x="1" y="4.5" width="14" height="8" rx="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8" cy="8.5" r="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 7.5v2M12.5 7.5v2" />
    </svg>
  );
}

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <>
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-24 border-b border-stroke">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
            Careers
          </p>
          <h1
            className="text-4xl desktop:text-5xl font-bold text-ink leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Jobs
          </h1>
        </div>
      </section>

      {jobs.length === 0 ? (
        /* ── Holding state — renders until at least one job exists ─────────── */
        <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-20">
          <div className="max-w-xl mx-auto text-center">
            <p className="text-copy">No open positions right now — check back soon.</p>
          </div>
        </section>
      ) : (
        /* ── Job grid ────────────────────────────────────────────────────────── */
        <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-6">
            {jobs.map((job) => (
              <article
                key={job.id}
                className="bg-white rounded-[0.75rem] border border-stroke p-6 flex flex-col gap-5"
              >
                {/* Title + badges */}
                <div className="flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-sky-light text-ink text-xs font-semibold">
                      {job.employmentType}
                    </span>
                    {job.registrationRequired && (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-gold/10 text-gold text-xs font-semibold">
                        Registration required
                      </span>
                    )}
                  </div>
                  <Link href={`/jobs/${job.id}`} className="group">
                    <h2
                      className="text-xl font-semibold text-ink group-hover:text-sky transition-colors duration-150 leading-snug"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {job.title}
                    </h2>
                  </Link>
                </div>

                {/* Location + pay */}
                <div className="space-y-1.5">
                  <p className="flex items-center gap-1.5 text-sm text-copy">
                    <PinIcon />
                    {job.location}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                    <MoneyIcon />
                    {job.pay}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-copy leading-relaxed line-clamp-3 flex-1">
                  {job.description}
                </p>

                {/* CTA */}
                <Link
                  href={`/jobs/${job.id}`}
                  className="text-sm font-semibold text-sky self-start hover:underline"
                >
                  View position →
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
