import { notFound } from "next/navigation";
import type { Metadata } from "next";
import pathways from "@/content/pathways.json";
import courses from "@/content/courses.json";
import StepList from "@/components/StepList";
import PrimaryButton from "@/components/ui/PrimaryButton";
import FlagIcon from "@/components/FlagIcon";
import PageHeaderImage from "@/components/PageHeaderImage";

export function generateStaticParams() {
  return pathways.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pathway = pathways.find((p) => p.slug === slug);
  if (!pathway) return {};
  const previewSteps = pathway.steps.slice(0, 2).join(", ");
  const remaining = pathway.steps.length - 2;
  const stepSuffix = remaining > 0
    ? ` and ${remaining} more step${remaining > 1 ? "s" : ""}`
    : "";
  return {
    title: `${pathway.name} | Mlimani Pathways`,
    description: `${pathway.name} pathway: ${previewSteps}${stepSuffix}. Step-by-step licensure and registration guidance from Mlimani.`,
  };
}

export default async function PathwayDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pathway = pathways.find((p) => p.slug === slug);
  if (!pathway) notFound();

  const relatedCourses = pathway.related_courses
    .map((courseSlug) => courses.find((c) => c.slug === courseSlug))
    .filter(Boolean) as typeof courses;

  return (
    <>
      {/* Hero banner header */}
      <PageHeaderImage src="/assets/pathway-header.jpg" imagePosition={pathway.imagePosition}>
        <p className="text-xs font-semibold uppercase tracking-widest text-white/70 mb-4">
          Pathway
        </p>
        <div className="flex items-center gap-4">
          <FlagIcon
            code={pathway.countryCode}
            className="w-14 h-[37px] rounded-[4px] shrink-0 shadow-md"
          />
          <h1
            className="text-4xl desktop:text-5xl font-bold text-white leading-tight"
            style={{
              fontFamily: "var(--font-heading)",
              textShadow: "0 1px 8px rgba(14,26,43,0.9), 0 2px 20px rgba(14,26,43,0.7)",
            }}
          >
            {pathway.name}
          </h1>
        </div>
      </PageHeaderImage>

      {/* Steps + sidebar */}
      <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-12">
        <div className="max-w-5xl mx-auto grid grid-cols-1 desktop:grid-cols-3 gap-10">

          {/* Step list */}
          <div className="desktop:col-span-2">
            <h2
              className="text-lg font-semibold text-ink mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Your steps
            </h2>
            <StepList steps={pathway.steps} />
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-6">
            <PrimaryButton href={`/enroll?pathway=${slug}`} className="w-full justify-center">
              {pathway.cta_label}
            </PrimaryButton>
          </div>
        </div>
      </section>

      {/* How to prepare — course content inlined from courses.json */}
      {relatedCourses.length > 0 && (
        <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-12">
          <div className="max-w-5xl mx-auto">
            <h2
              className="text-2xl font-bold text-ink mb-8"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              How to prepare
            </h2>
            <div className={`grid grid-cols-1 gap-8 ${relatedCourses.length > 1 ? "tablet:grid-cols-2" : ""}`}>
              {relatedCourses.map((course) => (
                <div key={course.slug} className="rounded-xl border border-stroke bg-mist p-6 flex flex-col gap-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3
                      className="text-lg font-semibold text-ink"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {course.name}
                    </h3>
                    {course.stat_highlight && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-gold text-white text-xs font-semibold whitespace-nowrap">
                        {course.stat_highlight}
                      </span>
                    )}
                  </div>
                  <ul className="space-y-3">
                    {course.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="mt-[5px] flex-shrink-0 w-4 h-4"
                          aria-hidden="true"
                        >
                          <circle cx="8" cy="8" r="8" fill="#D6EEFF" />
                          <path d="M4 8l2.5 3 5-6" stroke="#0A6EBD" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span className="text-copy leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <PrimaryButton href={`/enroll?course=${course.slug}`} size="sm">
                      {course.cta_label}
                    </PrimaryButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
