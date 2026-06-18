import Link from "next/link";
import { type ButtonHTMLAttributes } from "react";

interface PrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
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
 * The single CTA button style used across the entire site for every primary
 * action: "Apply Now", "Start your journey", "Get started", "Find your pathway".
 * Sky (#0A6EBD) background — the one consistent accent color per BRAND.md.
 *
 * Pass `href` to render as an <a> (via Next.js Link); omit for <button>.
 */
export default function PrimaryButton({
  href,
  children,
  size = "md",
  className = "",
  disabled,
  ...rest
}: PrimaryButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const colors = "bg-sky text-white hover:bg-[#085fa3] active:bg-[#074e87]";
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
