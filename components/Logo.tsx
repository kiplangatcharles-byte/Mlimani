import Link from "next/link";

interface LogoProps {
  className?: string;
}

/*
 * Text wordmark — renders "Mlimani" in the Ink brand color.
 * When the real logo file arrives, replace the <span> below with an <Image>
 * tag (or inline SVG). Header and Footer import this component and won't
 * need to change.
 */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link href="/" aria-label="Mlimani — home" className={`inline-flex items-center ${className}`}>
      <span
        className="font-display font-bold text-ink text-xl tracking-tight leading-none select-none"
        style={{ fontFamily: "var(--font-heading), ui-sans-serif, system-ui, sans-serif" }}
      >
        Mlimani
      </span>
    </Link>
  );
}
