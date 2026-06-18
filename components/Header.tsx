"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "./Logo";
import PrimaryButton from "./ui/PrimaryButton";

const navLinks = [
  { label: "Pathways", href: "/pathways" },
  { label: "Webinars", href: "/webinars" },
  { label: "Jobs",     href: "/jobs" },
  { label: "About",    href: "/about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-stroke">
      <div className="max-w-7xl mx-auto px-4 tablet:px-6 desktop:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden tablet:flex items-center gap-6" aria-label="Primary navigation">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="text-sm font-medium text-copy hover:text-sky transition-colors duration-150"
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden tablet:block">
            <PrimaryButton href="/enroll" size="sm">
              Start your journey
            </PrimaryButton>
          </div>

          {/* Mobile hamburger */}
          <button
            className="tablet:hidden p-2 rounded-md text-copy hover:text-ink hover:bg-mist transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
                <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="tablet:hidden border-t border-stroke bg-white">
          <nav className="flex flex-col px-4 py-4 gap-1" aria-label="Mobile navigation">
            {navLinks.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="text-base font-medium text-copy hover:text-sky py-2 transition-colors duration-150"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
            <div className="pt-3 border-t border-stroke mt-2">
              <PrimaryButton
                href="/enroll"
                className="w-full justify-center"
                onClick={() => setMenuOpen(false)}
              >
                Start your journey
              </PrimaryButton>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
