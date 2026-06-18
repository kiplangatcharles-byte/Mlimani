import type { Metadata } from "next";
import pathways from "@/content/pathways.json";
import PathwayCarousel from "@/components/PathwayCarousel";
import PhotoSlot from "@/components/PhotoSlot";

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2l7 4v6c0 5.25-3.5 8.75-7 10-3.5-1.25-7-4.75-7-10V6z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function HeadsetIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3z" />
      <path d="M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Nursing Pathways",
  description:
    "Explore every licensure and registration pathway Mlimani supports — from NCLEX USA to SCFHS KSA — and find the route that matches your destination.",
};

// Display order for the carousel (preserves the original grouped sequence).
const ORDERED_SLUGS = [
  "nclex-usa", "nclex-canada", "nmc-uk", "ireland-rn", "aurn-program", "new-zealand-rn",
  "germany-nursing", "pflege-ausbildung",
  "dha-dubai", "doh-abu-dhabi", "moh-uae", "moph-qatar", "scfhs-ksa",
];

export default function PathwaysPage() {
  const ordered = ORDERED_SLUGS
    .map((slug) => pathways.find((p) => p.slug === slug))
    .filter(Boolean) as typeof pathways;

  return (
    <>
      {/* Hero */}
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-24 border-b border-stroke">
        <div className="max-w-5xl mx-auto grid grid-cols-1 desktop:grid-cols-2 gap-8 desktop:gap-12 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
              Pathways
            </p>
            <h1
              className="text-4xl desktop:text-5xl font-bold text-ink leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Nursing Pathways
            </h1>
            <p className="text-lg text-copy mt-5 max-w-lg">
              A structured route to international practice — from licensing to placement,
              across the destinations that matter most.
            </p>

            {/* Trust badges */}
            <div className="flex flex-col gap-4 mt-8">
              {[
                { icon: <GlobeIcon />,       label: "Globally Recognised", desc: "Pathways aligned to international standards" },
                { icon: <ShieldCheckIcon />, label: "Trusted Pathways",    desc: "Built with experts and licensing bodies" },
                { icon: <HeadsetIcon />,     label: "End-to-End Support",  desc: "We guide you from start to success" },
              ].map(({ icon, label, desc }) => (
                <div key={label} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-sky-light flex items-center justify-center text-sky shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{label}</p>
                    <p className="text-xs text-copy mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden tablet:block">
            <PhotoSlot
              alt=""
              variant="hero"
              className="aspect-[4/3] w-full rounded-xl"
            />
          </div>
        </div>
      </section>

      {/* Pathway carousel */}
      <div className="bg-mist px-4 tablet:px-6 desktop:px-8 py-12 overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-6">
            <h2
              className="text-2xl font-bold text-ink"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Choose your destination
            </h2>
            <p className="text-copy mt-2 max-w-xl">
              Browse pathways and find the one that fits your background and goals.
            </p>
          </div>
          <PathwayCarousel pathways={ordered} />
        </div>
      </div>
    </>
  );
}
