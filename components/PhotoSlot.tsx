import Image from "next/image";

interface PhotoSlotProps {
  /** Swap to a real image with one prop: src="/images/your-photo.jpg" */
  src?: string;
  alt: string;
  /** Which built-in illustration to render when src is absent */
  variant?: "hero" | "avatar";
  className?: string;
}

export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Background — none so this can be layered over photos */}
      <rect width="480" height="360" fill="none" rx="12" />

      {/* Concentric rings from Nairobi hub — suggest globe reach */}
      <circle cx="289" cy="183" r="55"  stroke="#0A6EBD" strokeWidth="0.75" strokeOpacity="0.10" />
      <circle cx="289" cy="183" r="100" stroke="#0A6EBD" strokeWidth="0.75" strokeOpacity="0.08" />
      <circle cx="289" cy="183" r="150" stroke="#0A6EBD" strokeWidth="0.75" strokeOpacity="0.06" />
      <circle cx="289" cy="183" r="200" stroke="#0A6EBD" strokeWidth="0.75" strokeOpacity="0.04" />

      {/* Dotted lines — Nursing / German-track destinations (Sky) */}
      {/* → US */}
      <line x1="289" y1="183" x2="109" y2="102" stroke="#0A6EBD" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.50" strokeLinecap="round" />
      {/* → Canada */}
      <line x1="289" y1="183" x2="139" y2="89"  stroke="#0A6EBD" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.50" strokeLinecap="round" />
      {/* → Ireland */}
      <line x1="289" y1="183" x2="228" y2="73"  stroke="#0A6EBD" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.50" strokeLinecap="round" />
      {/* → UK */}
      <line x1="289" y1="183" x2="240" y2="77"  stroke="#0A6EBD" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.50" strokeLinecap="round" />
      {/* → Germany */}
      <line x1="289" y1="183" x2="258" y2="73"  stroke="#0A6EBD" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.50" strokeLinecap="round" />
      {/* → Australia */}
      <line x1="289" y1="183" x2="441" y2="248" stroke="#0A6EBD" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.50" strokeLinecap="round" />
      {/* → New Zealand */}
      <line x1="289" y1="183" x2="466" y2="256" stroke="#0A6EBD" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.50" strokeLinecap="round" />

      {/* Dotted lines — Gulf destinations (Gold) */}
      {/* → Saudi Arabia */}
      <line x1="289" y1="183" x2="294" y2="132" stroke="#C9912A" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.60" strokeLinecap="round" />
      {/* → Qatar */}
      <line x1="289" y1="183" x2="308" y2="124" stroke="#C9912A" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.60" strokeLinecap="round" />
      {/* → UAE */}
      <line x1="289" y1="183" x2="322" y2="118" stroke="#C9912A" strokeWidth="1.25" strokeDasharray="3 6" strokeOpacity="0.60" strokeLinecap="round" />

      {/* Destination dots — Nursing / German-track (Sky) */}
      <circle cx="109" cy="102" r="4.5" fill="#0A6EBD" fillOpacity="0.75" />
      <circle cx="139" cy="89"  r="4.5" fill="#0A6EBD" fillOpacity="0.75" />
      <circle cx="228" cy="73"  r="4.5" fill="#0A6EBD" fillOpacity="0.75" />
      <circle cx="240" cy="77"  r="4.5" fill="#0A6EBD" fillOpacity="0.75" />
      <circle cx="258" cy="73"  r="4.5" fill="#0A6EBD" fillOpacity="0.75" />
      <circle cx="441" cy="248" r="4.5" fill="#0A6EBD" fillOpacity="0.75" />
      <circle cx="466" cy="256" r="4.5" fill="#0A6EBD" fillOpacity="0.75" />

      {/* Destination dots — Gulf (Gold) */}
      <circle cx="294" cy="132" r="4.5" fill="#C9912A" fillOpacity="0.85" />
      <circle cx="308" cy="124" r="4.5" fill="#C9912A" fillOpacity="0.85" />
      <circle cx="322" cy="118" r="4.5" fill="#C9912A" fillOpacity="0.85" />

      {/* Nairobi hub — Gold, triple-ring treatment */}
      <circle cx="289" cy="183" r="14"  fill="#C9912A" fillOpacity="0.12" />
      <circle cx="289" cy="183" r="9"   fill="#C9912A" fillOpacity="0.28" />
      <circle cx="289" cy="183" r="5.5" fill="#C9912A" />
      <circle cx="289" cy="183" r="2"   fill="white"   fillOpacity="0.70" />
    </svg>
  );
}

function AvatarIllustration() {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      aria-hidden="true"
    >
      {/* Sky-light background */}
      <circle cx="36" cy="36" r="36" fill="#D6EEFF" />

      {/* Head */}
      <circle cx="36" cy="26" r="12" fill="#0A6EBD" opacity="0.72" />

      {/* Shoulders */}
      <path
        d="M 9 64 C 9 49 21 44 36 44 C 51 44 63 49 63 64"
        fill="#0A6EBD" opacity="0.52"
      />

      {/* Gold accent ring */}
      <circle cx="36" cy="36" r="33" stroke="#C9912A" strokeWidth="2" opacity="0.42" />
    </svg>
  );
}

export default function PhotoSlot({
  src,
  alt,
  variant = "hero",
  className = "",
}: PhotoSlotProps) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={src} alt={alt} fill className="object-cover" />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      {variant === "avatar" ? <AvatarIllustration /> : <HeroIllustration />}
    </div>
  );
}
