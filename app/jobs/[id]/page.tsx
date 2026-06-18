import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import PrimaryButton from "@/components/ui/PrimaryButton";
import JobShareBar from "@/components/JobShareBar";

export const dynamic = "force-dynamic";

const applyBtnClass =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors duration-150 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2 " +
  "bg-sky text-white hover:bg-[#085fa3] active:bg-[#074e87] px-6 py-3 text-base";

function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

// Split free-text description into paragraph and bullet-list segments so that
// lines starting with "- ", "• ", or "* " render as checkmark list items.
type Segment = { kind: "para"; text: string } | { kind: "list"; items: string[] };

function parseDescription(text: string): Segment[] {
  const segments: Segment[] = [];
  for (const line of text.split("\n")) {
    if (/^[-•*]\s/.test(line.trimStart())) {
      const item = line.trimStart().replace(/^[-•*]\s+/, "");
      const last = segments[segments.length - 1];
      if (last?.kind === "list") { last.items.push(item); }
      else { segments.push({ kind: "list", items: [item] }); }
    } else {
      const last = segments[segments.length - 1];
      if (last?.kind === "para") { last.text += "\n" + line; }
      else { segments.push({ kind: "para", text: line }); }
    }
  }
  return segments.filter((s) => s.kind !== "para" || s.text.trim() !== "");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id } });
  if (!job) return {};
  return {
    title: `${job.title} | Mlimani Jobs`,
    description: `${job.title} — ${job.location}. ${job.employmentType}. Apply via Mlimani.`,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await prisma.job.findUnique({ where: { id } });
  if (!job) notFound();

  const segments = parseDescription(job.description);
  const hasSecondaryMeta = job.workModel || job.experienceLevel || job.industry || job.department;

  return (
    <>
      {/* Header */}
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-24 border-b border-stroke">
        <div className="max-w-3xl mx-auto">

          <Link
            href="/jobs"
            className="inline-flex items-center gap-1 text-xs font-semibold text-sub hover:text-sky transition-colors mb-8"
          >
            ← Back to all jobs
          </Link>

          <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
            Careers
          </p>

          <h1
            className="text-4xl desktop:text-5xl font-bold text-ink leading-tight mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {job.title}
          </h1>

          {/* Primary metadata */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm text-copy">
              {/* Map-pin icon — matches About page and Jobs hub */}
              <svg className="w-4 h-4 text-sub shrink-0" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 1.5a4.5 4.5 0 014.5 4.5c0 3.5-4.5 8.5-4.5 8.5S3.5 9.5 3.5 6A4.5 4.5 0 018 1.5z" />
                <circle cx="8" cy="6" r="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {job.location}
            </span>

            <span className="text-stroke" aria-hidden>·</span>

            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-sky-light text-ink text-xs font-semibold">
              {job.employmentType}
            </span>

            <span className="text-stroke" aria-hidden>·</span>

            <span className="text-sm font-semibold text-ink">{job.pay}</span>

            {job.registrationRequired && (
              <>
                <span className="text-stroke" aria-hidden>·</span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-gold/10 text-gold text-xs font-semibold">
                  Registration required
                </span>
              </>
            )}

            {job.visaSponsorship && (
              <>
                <span className="text-stroke" aria-hidden>·</span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-sky/10 text-sky text-xs font-semibold">
                  Visa sponsorship available
                </span>
              </>
            )}
          </div>

          {/* Secondary metadata — only shown when at least one optional field is set */}
          {hasSecondaryMeta && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 text-sm text-copy">
              {job.workModel && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-mist border border-stroke text-xs font-semibold text-ink">
                  {job.workModel}
                </span>
              )}
              {job.experienceLevel && (
                <span>{job.experienceLevel}</span>
              )}
              {job.industry && (
                <span><span className="text-sub">Industry: </span>{job.industry}</span>
              )}
              {job.department && (
                <span><span className="text-sub">Dept: </span>{job.department}</span>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Body */}
      <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl border border-stroke p-8">

            {/* "About the role" heading with document icon */}
            <h2
              className="flex items-center gap-2 text-lg font-semibold text-ink mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              <svg className="w-5 h-5 text-sky shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              About the role
            </h2>

            {/* Description — paragraphs and bullet-list segments */}
            <div className="space-y-4">
              {segments.map((seg, i) =>
                seg.kind === "list" ? (
                  <ul key={i} className="space-y-2">
                    {seg.items.map((item, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <svg viewBox="0 0 16 16" fill="none" className="mt-[2px] shrink-0 w-3.5 h-3.5" aria-hidden>
                          <circle cx="8" cy="8" r="8" fill="#D6EEFF" />
                          <path d="M4 8l2.5 3 5-6" stroke="#0A6EBD" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="text-sm text-copy leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p key={i} className="text-sm text-copy leading-relaxed whitespace-pre-wrap">{seg.text}</p>
                )
              )}
            </div>

            {/* Apply + Share */}
            <div className="mt-8 pt-6 border-t border-stroke flex flex-col tablet:flex-row items-start tablet:items-center justify-between gap-4">
              {job.link ? (
                <a href={job.link} target="_blank" rel="noopener noreferrer" className={applyBtnClass}>
                  Apply for Position
                </a>
              ) : (
                <PrimaryButton href="/enroll">Apply for Position</PrimaryButton>
              )}
              <JobShareBar title={job.title} />
            </div>

            {/* Meta footer — ref code and posted date */}
            <div className="mt-4 pt-4 border-t border-stroke flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-sub">
              {job.jobRef && (
                <span>Ref: <span className="font-mono text-ink">{job.jobRef}</span></span>
              )}
              <span>Posted {formatDate(job.createdAt)}</span>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
