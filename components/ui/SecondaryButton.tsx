import Link from "next/link";
import { type ButtonHTMLAttributes } from "react";

interface SecondaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

/*
 * Ghost/outline button for secondary actions: "How it works", anchor scrolls,
 * soft navigation CTAs. Uses Ink border and text — intentionally different
 * from PrimaryButton so the hierarchy is visually clear.
 */
export default function SecondaryButton({
  href,
  children,
  size = "md",
  className = "",
  disabled,
  ...rest
}: SecondaryButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-lg border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const colors =
    "border-ink text-ink bg-transparent hover:bg-ink hover:text-white active:bg-[#0a1520]";
  const classes = `${base} ${colors} ${sizeClasses[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
