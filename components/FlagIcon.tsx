import {
  US, CA, GB, AU, IE, NZ, DE, AE, QA, SA,
  type FlagComponent,
} from "country-flag-icons/react/3x2";

const FLAGS: Record<string, FlagComponent> = {
  US, CA, GB, AU, IE, NZ, DE, AE, QA, SA,
};

interface FlagIconProps {
  /** ISO 3166-1 alpha-2 country code */
  code: string;
  /** Accessible label; omit for decorative use */
  label?: string;
  className?: string;
}

export default function FlagIcon({ code, label, className = "" }: FlagIconProps) {
  const Flag = FLAGS[code];
  if (!Flag) return null;
  return (
    <Flag
      aria-label={label}
      aria-hidden={!label}
      className={className}
    />
  );
}
