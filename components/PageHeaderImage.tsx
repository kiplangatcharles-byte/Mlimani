import { existsSync } from "fs";
import path from "path";
import Image from "next/image";
import type { ReactNode } from "react";

interface PageHeaderImageProps {
  /** Public-root path, e.g. "/assets/pathway-header.jpg" */
  src: string;
  alt?: string;
  children: ReactNode;
  /**
   * CSS object-position value applied to the cover image.
   * Defaults to "top" — biases toward the upper frame where faces typically sit.
   * Override per-page via pathways.json / courses.json imagePosition field,
   * e.g. "center", "20% 30%", "top center".
   */
  imagePosition?: string;
}

/** Used when the real image file hasn't been dropped in yet. */
function DarkIllustrationBackground() {
  return (
    <svg
      viewBox="0 0 1200 420"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute inset-0 w-full h-full"
      aria-hidden="true"
    >
      {/* Large globe circles — Sky at very low opacity on Ink */}
      <circle cx="900" cy="100" r="340" fill="#0A6EBD" fillOpacity="0.10" />
      <circle cx="600" cy="260" r="220" fill="#0A6EBD" fillOpacity="0.07" />
      <circle cx="160" cy="360" r="150" fill="#0A6EBD" fillOpacity="0.08" />

      {/* Gold sweeping arcs */}
      <path
        d="M 0 380 C 300 220 700 180 1200 60"
        stroke="#C9912A" strokeWidth="2.5" strokeLinecap="round" opacity="0.35"
      />
      <path
        d="M 0 410 C 300 250 700 210 1200 90"
        stroke="#C9912A" strokeWidth="1" strokeLinecap="round" opacity="0.18"
      />

      {/* Pathway node chain */}
      <circle cx="160" cy="330" r="7"   fill="#0A6EBD" opacity="0.40" />
      <circle cx="360" cy="260" r="6"   fill="#0A6EBD" opacity="0.35" />
      <circle cx="560" cy="200" r="7.5" fill="#C9912A" opacity="0.45" />
      <circle cx="780" cy="148" r="6"   fill="#0A6EBD" opacity="0.35" />
      <circle cx="980" cy="105" r="7"   fill="#0A6EBD" opacity="0.35" />
      <path
        d="M 160 330 L 360 260 L 560 200 L 780 148 L 980 105"
        stroke="#0A6EBD" strokeWidth="1.5" strokeDasharray="6 5" opacity="0.22"
      />

      {/* Dot clusters */}
      <circle cx="60"   cy="80"  r="4.5" fill="#0A6EBD" opacity="0.28" />
      <circle cx="90"   cy="55"  r="3"   fill="#C9912A" opacity="0.32" />
      <circle cx="40"   cy="50"  r="2.5" fill="#0A6EBD" opacity="0.22" />
      <circle cx="1120" cy="340" r="4.5" fill="#C9912A" opacity="0.30" />
      <circle cx="1150" cy="360" r="3"   fill="#0A6EBD" opacity="0.24" />

      {/* Accent blobs */}
      <circle cx="440"  cy="120" r="45" fill="#0A6EBD" opacity="0.06" />
      <circle cx="860"  cy="320" r="35" fill="#C9912A" opacity="0.07" />
    </svg>
  );
}

/**
 * Full-width hero banner. Renders the real image as a background when
 * the file exists in public/; falls back to a dark illustrated background.
 * A gradient overlay ensures text is legible in both cases.
 * Drop the image file into public/assets/ with no code change required.
 */
export default function PageHeaderImage({
  src,
  alt = "",
  children,
  imagePosition = "top",
}: PageHeaderImageProps) {
  const absolutePath = path.join(process.cwd(), "public", src);
  const fileExists = existsSync(absolutePath);

  return (
    <div className="relative min-h-[320px] tablet:min-h-[400px] desktop:min-h-[500px] bg-ink flex items-end overflow-hidden">

      {/* Background layer */}
      {fileExists ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: imagePosition }}
          priority
        />
      ) : (
        <DarkIllustrationBackground />
      )}

      {/* Gradient: transparent at top so the photo reads as a photo, dark at bottom where text sits */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/20"
        aria-hidden="true"
      />

      {/* Text content — sits above the gradient */}
      <div className="relative z-10 w-full px-4 tablet:px-6 desktop:px-8 pb-12 desktop:pb-16">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </div>

    </div>
  );
}
