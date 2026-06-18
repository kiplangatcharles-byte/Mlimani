import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrimaryButton from "@/components/ui/PrimaryButton";
import SecondaryButton from "@/components/ui/SecondaryButton";
import EmailCapture from "@/components/EmailCapture";
import { HeroIllustration } from "@/components/PhotoSlot";
import DarkTestimonialCarousel from "@/components/DarkTestimonialCarousel";
import { prisma } from "@/lib/prisma";

// Dynamic rendering — testimonials can change at any time via admin.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mlimani — Global Healthcare Career Accelerator",
  description:
    "From licensure to placement, Mlimani guides nurses through every step of working abroad — with clear milestones and people who've done it. Explore 13 global pathways.",
};

function AssessIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <line x1="16.5" y1="16.5" x2="22" y2="22" />
    </svg>
  );
}

function PrepareIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function LicenseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 4v6c0 5.25-3.5 8.75-7 10-3.5-1.25-7-4.75-7-10V6z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function PlaceIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <line x1="2" y1="12" x2="22" y2="12" />
    </svg>
  );
}

function HealthcareIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="9" cy="9" r="8.25" fill="#D6EEFF" stroke="#0A6EBD" strokeWidth="1.25" />
      <rect x="8" y="5" width="2" height="8" rx="1" fill="#0A6EBD" />
      <rect x="5" y="8" width="8" height="2" rx="1" fill="#0A6EBD" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      width="12"
      height="12"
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

function GlobeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
    </svg>
  );
}

function NavigationIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="3 11 22 2 13 21 11 13 3 11" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 4v6c0 5.25-3.5 8.75-7 10-3.5-1.25-7-4.75-7-10V6z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function AirplaneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function UsersIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function formatWebinarTime(date: Date) {
  return date.toISOString().slice(11, 16) + " UTC";
}

export default async function Home() {
  const [testimonials, upcomingWebinars] = await Promise.all([
    prisma.testimonial.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.event.findMany({
      where: { date: { gte: new Date() } },
      orderBy: { date: "asc" },
      take: 3,
    }),
  ]);

  return (
    <>
      {/* 1 — Hero */}
      {/* min-h-screen (100vh) is the fallback; 100svh overrides on modern browsers
          so browser chrome on mobile is never counted as visible viewport height */}
      <section className="relative overflow-hidden min-h-screen flex flex-col justify-center" style={{ minHeight: "100svh" }}>
        {/* Background photo */}
        <Image
          src="/assets/landmarks/nairobi.jpg"
          alt=""
          fill
          className="object-cover object-center"
          priority
        />

        {/* Solid dark panel (0–38%) with short fade to transparent (38–55%) — photo fully clear on right */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to right, rgba(14,26,43,0.92) 0%, rgba(14,26,43,0.92) 38%, transparent 55%)" }}
          aria-hidden="true"
        />

        {/* World-map dot illustration — subtle bottom-left corner accent layered over photo */}
        <div
          className="absolute bottom-0 left-0 w-56 desktop:w-72 opacity-[0.18] pointer-events-none select-none"
          aria-hidden="true"
        >
          <HeroIllustration />
        </div>

        <div className="relative z-10 px-4 tablet:px-6 desktop:px-8 py-20 desktop:py-28">
          {/* Text column — max-w-[34%] keeps the right edge inside the 38% solid panel */}
          <div className="mx-auto desktop:mx-0 desktop:max-w-[34%] text-center desktop:text-left">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
              Global Career Accelerator
            </p>
            <h1
              className="text-4xl font-bold text-white mb-6 leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Your pathway to a global healthcare career
            </h1>
            <p className="text-lg text-white/75 mb-8">
              From licensure to placement, Mlimani guides nurses through every
              step of working abroad — with clear milestones and people
              who&apos;ve done it.
            </p>
            <div className="flex flex-col tablet:flex-row gap-4 justify-center desktop:justify-start">
              <PrimaryButton href="/pathways" size="lg">
                Find your pathway
              </PrimaryButton>
              <SecondaryButton
                href="#how-it-works"
                size="lg"
                className="!border-white/60 !text-white hover:!bg-white/15 hover:!text-white"
              >
                How it works
              </SecondaryButton>
            </div>
            <p className="mt-6 text-sm text-white/55">
              Trusted by professionals in 40+ countries
            </p>
          </div>
        </div>
      </section>

      {/* 3 — Process Steps */}
      <section id="how-it-works" className="bg-white px-4 tablet:px-6 desktop:px-8 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
              Our proven process
            </p>
            <h2
              className="text-3xl font-bold text-ink"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Four steps,{" "}
              <span className="text-sky">fully supported</span>
            </h2>
            <p className="text-copy mt-4 max-w-xl mx-auto">
              A structured journey from first assessment to international placement — every stage mapped and guided.
            </p>
          </div>

          <div className="relative">
            {/* Dotted connector — extends from col-1 center to just before the airplane */}
            <div
              className="hidden desktop:block absolute top-7 left-[12.5%] right-[2%] border-t-2 border-dashed border-sky/25 z-0"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-4 gap-8">
              {[
                { label: "Assess",  icon: <AssessIcon />,  desc: "Profile your qualifications and match to destinations where you can practice." },
                { label: "Prepare", icon: <PrepareIcon />, desc: "Exam prep, language, and documentation support tailored to your route." },
                { label: "License", icon: <LicenseIcon />, desc: "Navigate registration and credentialing with step-by-step guidance." },
                { label: "Place",   icon: <PlaceIcon />,   desc: "Get matched with vetted employers and relocate with confidence." },
              ].map(({ label, icon, desc }) => (
                <div key={label} className="flex flex-col items-center text-center gap-4">
                  <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-white border-2 border-sky text-sky shadow-sm shrink-0">
                    {icon}
                  </div>
                  <div>
                    <h3
                      className="text-xl font-semibold text-ink"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {label}
                    </h3>
                    <p className="text-sm text-copy leading-relaxed mt-2">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Airplane — departure marker after the final step, desktop only */}
            <div
              className="hidden desktop:flex absolute top-7 -translate-y-1/2 right-0 z-10 items-center justify-center w-9 h-9 rounded-full bg-sky text-white shadow-sm"
              aria-hidden="true"
            >
              <AirplaneIcon />
            </div>
          </div>
        </div>
      </section>

      {/* 4 — Stats Bar */}
      <section className="relative overflow-hidden bg-ink px-4 tablet:px-6 desktop:px-8 py-16">
        {/* World-map dot-pattern texture */}
        <div
          className="absolute inset-0 flex items-center justify-center opacity-[0.07] pointer-events-none select-none"
          aria-hidden="true"
        >
          <div className="w-full max-w-4xl">
            <HeroIllustration />
          </div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-2 desktop:grid-cols-4 gap-8 text-center">
          {[
            { icon: <GlobeIcon />,       value: "40+",  label: "Destination Countries", desc: "Active placement pathways worldwide" },
            { icon: <UsersIcon />,       value: "12k+", label: "Professionals Guided",  desc: "Nurses who have completed the journey" },
            { icon: <ShieldCheckIcon />, value: "95%",  label: "Licensure Pass Rate",   desc: "First-attempt success with Mlimani prep" },
            { icon: <PlaceIcon />,       value: "300+", label: "Partner Employers",     desc: "Vetted healthcare networks ready to hire" },
          ].map(({ icon, value, label, desc }) => (
            <div key={label} className="flex flex-col items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0">
                {icon}
              </div>
              <div>
                <p className="text-4xl font-bold text-gold">{value}</p>
                <p className="text-xs font-semibold text-white/80 uppercase tracking-wide mt-1">{label}</p>
                <p className="text-xs text-white/55 mt-1 leading-snug">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5 — Who We Help */}
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-16">
        <div className="max-w-5xl mx-auto">
          <h2
            className="text-3xl font-bold text-ink mb-8"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Who we help
          </h2>
          <div className="flex flex-wrap gap-3 mb-5">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-light text-ink text-sm font-medium">
              <HealthcareIcon />
              Registered Nurses
            </span>
          </div>
          <p className="text-sm text-copy leading-relaxed max-w-xl">
            Every pathway, course, and resource on this site is built specifically for Registered Nurses pursuing licensure and placement abroad.
          </p>
        </div>
      </section>

      {/* TODO: cross-sell section removed — Coaching and Course CTAs pointed here.
           Consider replacing with a Jobs/employer cross-sell once that page exists. */}

      {/* 6 — Testimonials (Nairobi photo background) */}
      {testimonials.length > 0 && (
        <section className="relative overflow-hidden">
          <Image
            src="/assets/landmarks/nairobi.jpg"
            alt=""
            fill
            className="object-cover object-center"
          />
          {/* Gradient overlay — dark on left where text sits, fades to transparent
              on the right so the Nairobi photo is visible and uncovered there */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink/92 via-ink/65 to-transparent" aria-hidden="true" />
          <div className="relative z-10 px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-20">
            <div className="max-w-5xl mx-auto">
              <div className="max-w-2xl">
                <DarkTestimonialCarousel testimonials={testimonials} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 7 — Upcoming Webinars (only renders when at least one exists) */}
      {upcomingWebinars.length > 0 && (
        <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-16 border-t border-stroke">
          <div className="max-w-5xl mx-auto">

            {/* Section header */}
            <div className="flex items-start justify-between gap-4 mb-8">
              <div>
                <h2
                  className="text-2xl font-bold text-ink"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Upcoming webinars
                </h2>
                <span className="block w-8 h-0.5 bg-gold mt-2" aria-hidden="true" />
              </div>
              <Link
                href="/webinars"
                className="text-sm text-sky hover:underline shrink-0 mt-1"
              >
                View all webinars →
              </Link>
            </div>

            {/* Compact list */}
            <ul className="divide-y divide-stroke">
              {upcomingWebinars.map((webinar) => {
                const d = webinar.date;
                const month = d.toLocaleDateString("en-US", { month: "short" });
                const day   = d.toLocaleDateString("en-US", { day: "numeric" });
                const year  = d.toLocaleDateString("en-US", { year: "numeric" });
                return (
                  <li
                    key={webinar.id}
                    className="py-5 first:pt-0 last:pb-0"
                  >
                    <Link
                      href={`/webinars/${webinar.id}`}
                      className="flex items-start gap-5 group"
                    >
                      {/* Stacked date block */}
                      <div className="shrink-0 w-11 text-center pt-0.5">
                        <p className="text-[10px] font-semibold uppercase tracking-widest text-gold leading-none">
                          {month}
                        </p>
                        <p className="text-2xl font-bold text-ink leading-none mt-0.5">{day}</p>
                        <p className="text-[10px] text-sub mt-0.5 leading-none">{year}</p>
                      </div>

                      {/* Thin vertical rule */}
                      <div className="w-px self-stretch bg-stroke shrink-0" aria-hidden="true" />

                      {/* Title + time/format meta */}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-ink group-hover:text-sky transition-colors duration-150 leading-snug truncate">{webinar.title}</p>
                        <p className="flex items-center gap-1.5 mt-1 text-xs text-sub">
                          <ClockIcon />
                          <time dateTime={webinar.date.toISOString()}>
                            {formatWebinarTime(webinar.date)}
                          </time>
                          <span className="text-stroke" aria-hidden="true">·</span>
                          Online
                        </p>
                      </div>

                      <span className="shrink-0 text-sm font-semibold text-sky group-hover:underline pt-0.5">
                        Learn more →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* 8 — Email Capture */}
      <section className="bg-ink px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-20">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2
              className="text-3xl font-bold text-white mb-3"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Start your global journey
            </h2>
            <p className="text-white/70">
              Tell us where you are today and we&apos;ll map your route.
            </p>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-1 tablet:grid-cols-3 gap-4 mb-10">
            {[
              { icon: <GlobeIcon />,       label: "Global opportunities", desc: "Paths to 40+ countries" },
              { icon: <NavigationIcon />,  label: "Personalized guidance", desc: "Tailored to your goals" },
              { icon: <ShieldCheckIcon />, label: "Trusted support",       desc: "From application to arrival" },
            ].map(({ icon, label, desc }) => (
              <div key={label} className="flex items-start gap-3 bg-white/5 rounded-xl p-4">
                <div className="w-9 h-9 rounded-full bg-gold/20 flex items-center justify-center shrink-0 text-gold">
                  {icon}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{label}</p>
                  <p className="text-xs text-white/60 mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="max-w-xl mx-auto">
            <EmailCapture source="home" submitLabel="Get started" />
          </div>
        </div>
      </section>
    </>
  );
}
