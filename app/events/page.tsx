import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import EmailCapture from "@/components/EmailCapture";

// Dynamic rendering — content changes whenever an admin creates/edits/deletes
// an event, so we never serve a stale cached page.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming Mlimani events — webinars, workshops, and information sessions for healthcare professionals.",
};

function formatDate(date: Date) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function EventsPage() {
  const eventList = await prisma.event.findMany({ orderBy: { date: "asc" } });

  return (
    <>
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-24 border-b border-stroke">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
            Events
          </p>
          <h1
            className="text-4xl desktop:text-5xl font-bold text-ink leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Events
          </h1>
        </div>
      </section>

      {eventList.length === 0 ? (
        /* ── Holding state — renders until at least one event exists ─────── */
        <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-20">
          <div className="max-w-xl mx-auto text-center">
            <p className="text-copy mb-8">No upcoming events — get notified.</p>
            <EmailCapture source="events" submitLabel="Notify me" inputVariant="light" />
          </div>
        </section>
      ) : (
        /* ── Event listing ───────────────────────────────────────────────── */
        <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-12">
          <div className="max-w-5xl mx-auto space-y-6">
            {eventList.map((event) => (
              <article
                key={event.id}
                className="bg-white rounded-[0.75rem] border border-stroke p-6"
              >
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-sky-light text-ink text-xs font-semibold">
                    {event.format}
                  </span>
                  <time dateTime={event.date.toISOString()} className="text-xs text-sub">
                    {formatDate(event.date)}
                  </time>
                </div>
                <h2
                  className="text-xl font-semibold text-ink mb-2"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {event.title}
                </h2>
                <p className="text-sm text-copy leading-relaxed">{event.description}</p>
                {event.link && (
                  <Link
                    href={event.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 text-sm font-semibold text-sky hover:underline"
                  >
                    Register →
                  </Link>
                )}
              </article>
            ))}
          </div>

          <div className="max-w-xl mx-auto mt-16 text-center">
            <p className="text-copy mb-6">Get notified about upcoming events.</p>
            <EmailCapture source="events" submitLabel="Notify me" inputVariant="light" />
          </div>
        </section>
      )}
    </>
  );
}
