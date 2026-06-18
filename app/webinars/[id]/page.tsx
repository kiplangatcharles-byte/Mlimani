import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import FlagIcon from "@/components/FlagIcon";

export const dynamic = "force-dynamic";

function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(date: Date) {
  return date.toISOString().slice(11, 16) + " UTC";
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const webinar = await prisma.event.findUnique({ where: { id } });
  if (!webinar) return {};
  return {
    title: `${webinar.title} | Mlimani Webinars`,
    description: `${webinar.title} — ${formatDate(webinar.date)} at ${formatTime(webinar.date)}.`,
  };
}

export default async function WebinarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const webinar = await prisma.event.findUnique({ where: { id } });
  if (!webinar) notFound();

  const dtStart = webinar.date;
  const dtEnd = new Date(dtStart.getTime() + 60 * 60 * 1000);
  const fmtGcal = (d: Date) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const gcalUrl = new URL("https://calendar.google.com/calendar/render");
  gcalUrl.searchParams.set("action", "TEMPLATE");
  gcalUrl.searchParams.set("text", webinar.title);
  gcalUrl.searchParams.set("dates", `${fmtGcal(dtStart)}/${fmtGcal(dtEnd)}`);
  gcalUrl.searchParams.set(
    "details",
    webinar.description + (webinar.link ? `\n\nRegister: ${webinar.link}` : "")
  );
  gcalUrl.searchParams.set("location", "Online Webinar");

  const takeaways = webinar.keyTakeaways
    ? webinar.keyTakeaways.split("\n").map((l) => l.trim()).filter(Boolean)
    : [];

  return (
    <>
      {/* ── Header ────────────────────────────────────────────────────────── */}
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-24 border-b border-stroke">
        <div className="max-w-3xl mx-auto">

          <Link
            href="/webinars"
            className="inline-flex items-center gap-1 text-xs font-semibold text-sub hover:text-sky transition-colors mb-8"
          >
            ← All webinars
          </Link>

          <div className="flex items-center gap-3 mb-4">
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

          <h1
            className="text-4xl desktop:text-5xl font-bold text-ink leading-tight mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {webinar.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 text-sm text-sub">
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="1" y="2.5" width="14" height="12.5" rx="2" />
                <line x1="1" y1="6.5" x2="15" y2="6.5" />
                <line x1="5" y1="1" x2="5" y2="4" />
                <line x1="11" y1="1" x2="11" y2="4" />
              </svg>
              <time dateTime={webinar.date.toISOString()}>
                {formatDate(webinar.date)}
              </time>
            </span>
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="8" cy="8" r="7" />
                <polyline points="8,4 8,8 11,10" />
              </svg>
              <time dateTime={webinar.date.toISOString()}>
                {formatTime(webinar.date)}
              </time>
            </span>
            {webinar.audience && (
              <span className="flex items-center gap-1.5">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="6" cy="5" r="2.5" />
                  <path d="M1 14c0-2.76 2.24-5 5-5s5 2.24 5 5" />
                  <circle cx="12" cy="5" r="2" />
                  <path d="M14.5 14c0-2.21-1.12-4-2.5-4" />
                </svg>
                Open to {webinar.audience}
              </span>
            )}
          </div>

        </div>
      </section>

      {/* ── Body ──────────────────────────────────────────────────────────── */}
      <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-12">
        <div className="max-w-3xl mx-auto space-y-6">

          {/* About this webinar */}
          <div className="bg-white rounded-xl border border-stroke p-8">
            <h2
              className="flex items-center gap-2 text-lg font-semibold text-ink mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <svg className="w-5 h-5 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <polygon points="23 7 16 12 23 17 23 7" />
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2" />
              </svg>
              About this webinar
            </h2>
            <p className="text-sm text-copy leading-relaxed whitespace-pre-wrap">
              {webinar.description}
            </p>
          </div>

          {/* Key takeaways — conditional */}
          {takeaways.length > 0 && (
            <div className="bg-white rounded-xl border border-stroke p-8">
              <h2
                className="flex items-center gap-2 text-lg font-semibold text-ink mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <svg className="w-5 h-5 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
                Key takeaways
              </h2>
              <ul className="space-y-2">
                {takeaways.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <svg viewBox="0 0 16 16" fill="none" className="mt-[2px] shrink-0 w-3.5 h-3.5" aria-hidden>
                      <circle cx="8" cy="8" r="8" fill="#D6EEFF" />
                      <path d="M4 8l2.5 3 5-6" stroke="#0A6EBD" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="text-sm text-copy leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Speaker — conditional on speakerName */}
          {webinar.speakerName && (
            <div className="bg-white rounded-xl border border-stroke p-8">
              <h2
                className="flex items-center gap-2 text-lg font-semibold text-ink mb-6"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                <svg className="w-5 h-5 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                Your speaker
              </h2>
              <div className="flex items-start gap-4">
                {webinar.speakerPhotoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={webinar.speakerPhotoUrl}
                    alt={webinar.speakerName}
                    className="w-16 h-16 rounded-full shrink-0 object-cover border border-stroke"
                  />
                ) : (
                  <div
                    aria-hidden
                    className="w-16 h-16 rounded-full shrink-0 bg-sky-light flex items-center justify-center text-sky text-xl font-bold select-none"
                  >
                    {webinar.speakerName[0].toUpperCase()}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-ink">{webinar.speakerName}</p>
                  {webinar.speakerTitle && (
                    <p className="text-sm text-sub mt-0.5">{webinar.speakerTitle}</p>
                  )}
                  {webinar.speakerBio && (
                    <p className="text-sm text-copy leading-relaxed mt-3">{webinar.speakerBio}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* CTA row */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {webinar.link && (
              <a
                href={webinar.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2 bg-sky text-white hover:bg-[#085fa3] active:bg-[#074e87] px-6 py-3 text-sm"
              >
                Register now
              </a>
            )}
            <a
              href={gcalUrl.toString()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-stroke bg-white text-ink text-sm font-semibold hover:border-sky hover:text-sky transition-colors duration-150"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
                <line x1="12" y1="14" x2="12" y2="20" />
                <line x1="9" y1="17" x2="15" y2="17" />
              </svg>
              Add to calendar
            </a>
          </div>

        </div>
      </section>
    </>
  );
}
