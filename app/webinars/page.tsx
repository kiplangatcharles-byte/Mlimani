import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import EmailCapture from "@/components/EmailCapture";
import FlagIcon from "@/components/FlagIcon";

// Dynamic rendering — content changes whenever an admin creates/edits/deletes
// a webinar, so we never serve a stale cached page.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Webinars",
  description: "Upcoming Mlimani webinars and information sessions for healthcare professionals.",
};

function ExpertsIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 10l10-5 10 5-10 5-10-5z" />
      <path d="M6 12.5v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4" />
      <line x1="20" y1="10" x2="20" y2="15" />
    </svg>
  );
}

function LiveIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function CareerIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="1" y="2.5" width="14" height="12.5" rx="2" />
      <line x1="1" y1="6.5" x2="15" y2="6.5" />
      <line x1="5" y1="1" x2="5" y2="4" />
      <line x1="11" y1="1" x2="11" y2="4" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="7" />
      <polyline points="8,4 8,8 11,10" />
    </svg>
  );
}

function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(date: Date) {
  // Extract HH:MM directly from the ISO string to keep the display in UTC
  return date.toISOString().slice(11, 16) + " UTC";
}

export default async function WebinarsPage() {
  const webinarList = await prisma.event.findMany({ orderBy: { date: "asc" } });

  return (
    <>
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-24 border-b border-stroke">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
            Webinars
          </p>
          <h1
            className="text-4xl desktop:text-5xl font-bold text-ink leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Webinars
          </h1>
        </div>
      </section>

      {/* Trust badges — always visible */}
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-6 desktop:py-8 border-b border-stroke">
        <div className="max-w-5xl mx-auto grid grid-cols-1 tablet:grid-cols-3 gap-5 desktop:gap-8">
          {[
            {
              icon: <ExpertsIcon />,
              label: "Industry experts",
              desc: "Learn from professionals working abroad",
            },
            {
              icon: <LiveIcon />,
              label: "Live & interactive",
              desc: "Ask questions and get real answers",
            },
            {
              icon: <CareerIcon />,
              label: "Career focused",
              desc: "Actionable insights for your success",
            },
          ].map(({ icon, label, desc }) => (
            <div key={label} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-sky-light flex items-center justify-center shrink-0 text-sky">
                {icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{label}</p>
                <p className="text-sm text-copy">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {webinarList.length === 0 ? (
        /* ── Holding state — renders until at least one webinar exists ──────── */
        <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-20">
          <div className="max-w-xl mx-auto text-center">
            <p className="text-copy mb-8">No upcoming webinars — get notified.</p>
            <EmailCapture source="webinars" submitLabel="Notify me" inputVariant="light" />
          </div>
        </section>
      ) : (
        /* ── Webinar listing ─────────────────────────────────────────────────── */
        <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-12">
          <div className="max-w-5xl mx-auto grid grid-cols-1 tablet:grid-cols-2 gap-6">
            {webinarList.map((webinar) => (
              <Link
                key={webinar.id}
                href={`/webinars/${webinar.id}`}
                className="group block"
              >
                <article className="bg-white rounded-[0.75rem] border border-stroke p-6 flex flex-col gap-4 h-full transition-shadow group-hover:shadow-md">
                  {/* Header: flag (optional) + "Live webinar" tag */}
                  <div className="flex items-center gap-2.5">
                    {webinar.countryCode && (
                      <div className="w-9 h-9 rounded-full overflow-hidden shrink-0 bg-sky-light border border-stroke/40 flex items-center justify-center">
                        <FlagIcon code={webinar.countryCode} className="w-full" />
                      </div>
                    )}
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky/10 text-sky text-xs font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-sky shrink-0" aria-hidden />
                      Live webinar
                    </span>
                  </div>

                  {/* Title */}
                  <h2
                    className="text-xl font-semibold text-ink group-hover:text-sky transition-colors duration-150 leading-snug"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {webinar.title}
                  </h2>

                  {/* Description */}
                  <p className="text-sm text-copy leading-relaxed line-clamp-3 flex-1">
                    {webinar.description}
                  </p>

                  {/* Date + Time */}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-sub">
                    <span className="flex items-center gap-1.5">
                      <CalendarIcon />
                      <time dateTime={webinar.date.toISOString()}>
                        {formatDate(webinar.date)}
                      </time>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <ClockIcon />
                      {formatTime(webinar.date)}
                    </span>
                  </div>

                  {/* View detail affordance */}
                  <p className="text-sm font-semibold text-sky mt-auto pt-1">
                    View details →
                  </p>
                </article>
              </Link>
            ))}
          </div>

          <div className="max-w-xl mx-auto mt-16 bg-white rounded-[0.75rem] border border-stroke p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-sky-light flex items-center justify-center shrink-0 text-sky">
                <BellIcon />
              </div>
              <p className="font-semibold text-ink">Get notified about upcoming webinars.</p>
            </div>
            <EmailCapture source="webinars" submitLabel="Notify me" inputVariant="light" />
          </div>
        </section>
      )}
    </>
  );
}
