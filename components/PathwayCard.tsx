import Link from "next/link";
import PrimaryButton from "@/components/ui/PrimaryButton";
import FlagIcon from "@/components/FlagIcon";
import LandmarkImage from "@/components/LandmarkImage";

const PREVIEW_COUNT = 3;

const accentBorder = {
  sky:  "border-t-sky",
  gold: "border-t-gold",
  gray: "border-t-gray-300",
} as const;

const LANDMARKS: Record<string, string> = {
  "nclex-usa":         "/assets/landmarks/usa.jpg",
  "nclex-canada":      "/assets/landmarks/canada.jpg",
  "nmc-uk":            "/assets/landmarks/uk.jpg",
  "aurn-program":      "/assets/landmarks/australia.jpg",
  "ireland-rn":        "/assets/landmarks/ireland.jpg",
  "new-zealand-rn":    "/assets/landmarks/new-zealand.jpg",
  "germany-nursing":   "/assets/landmarks/germany.jpg",
  "pflege-ausbildung": "/assets/landmarks/germany.jpg",
  "dha-dubai":         "/assets/landmarks/uae.jpg",
  "doh-abu-dhabi":     "/assets/landmarks/uae.jpg",
  "moh-uae":           "/assets/landmarks/uae.jpg",
  "moph-qatar":        "/assets/landmarks/qatar.jpg",
  "scfhs-ksa":         "/assets/landmarks/saudi-arabia.jpg",
};

interface PathwayCardProps {
  name: string;
  slug: string;
  countryCode: string;
  steps: string[];
  ctaLabel: string;
  accentColor: "sky" | "gold" | "gray";
}

export default function PathwayCard({ name, slug, countryCode, steps, ctaLabel, accentColor }: PathwayCardProps) {
  const preview = steps.slice(0, PREVIEW_COUNT);
  const remaining = steps.length - PREVIEW_COUNT;
  const landmark = LANDMARKS[slug];

  return (
    <article className={`bg-white rounded-[0.75rem] border border-stroke border-t-2 ${accentBorder[accentColor]} overflow-hidden flex flex-col hover:border-sky hover:shadow-md hover:-translate-y-0.5 transition-all duration-150`}>
      {landmark && (
        <LandmarkImage
          src={landmark}
          alt={`${name} destination`}
          badge={
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white shadow-md bg-sky-light flex items-center justify-center">
              <FlagIcon code={countryCode} className="w-full scale-[1.5]" />
            </div>
          }
        />
      )}

      <div className="p-6 flex flex-col gap-5 flex-1">
        <Link href={`/pathways/${slug}`} className="group">
          <h2
            className="text-xl font-semibold text-ink group-hover:text-sky transition-colors duration-150 leading-snug"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {name}
          </h2>
        </Link>

        <ul className="space-y-2 flex-1">
          {preview.map((step) => (
            <li key={step} className="flex items-start gap-2.5">
              <svg
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mt-[2px] flex-shrink-0 w-3.5 h-3.5"
                aria-hidden="true"
              >
                <circle cx="8" cy="8" r="8" fill="#D6EEFF" />
                <path d="M4 8l2.5 3 5-6" stroke="#0A6EBD" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-sm text-copy leading-snug">{step}</span>
            </li>
          ))}
          {remaining > 0 && (
            <li className="text-xs text-sub pl-4">+{remaining} more step{remaining > 1 ? "s" : ""}</li>
          )}
        </ul>

        <PrimaryButton href={`/enroll?pathway=${slug}`} size="sm" className="self-start">
          {ctaLabel}
        </PrimaryButton>
      </div>
    </article>
  );
}
