import Link from "next/link";
import Logo from "./Logo";

function ChevronRight() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4.5 2l4 4-4 4" />
    </svg>
  );
}

function SupportIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
      <circle cx="12" cy="17" r=".5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg className="w-4 h-4 mt-0.5 shrink-0 text-gold" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8 1.5a4.5 4.5 0 014.5 4.5c0 3.5-4.5 8.5-4.5 8.5S3.5 9.5 3.5 6A4.5 4.5 0 018 1.5z" />
      <circle cx="8" cy="6" r="1.5" />
    </svg>
  );
}

function EnvelopeIcon() {
  return (
    <svg className="w-4 h-4 mt-0.5 shrink-0 text-gold" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="1" y="3.5" width="14" height="10" rx="1.5" />
      <path d="M1 5l7 5 7-5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-4 h-4 mt-0.5 shrink-0 text-gold" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M3 1.5h3l1.5 3.5-2 1.25A8.5 8.5 0 0010.75 10.5L12 8.5l3.5 1.5v3C15.5 14.33 14.33 15.5 13 15.5 6.1 15.5.5 9.9.5 3c0-1.33 1.17-2.5 2.5-2.5z" />
    </svg>
  );
}

const socialLinks = [
  {
    label: "Facebook",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.32 6.32 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.84 1.56V6.8a4.85 4.85 0 01-1.07-.11z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "#",
    icon: (
      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const navColumns = [
  {
    heading: "Pathways",
    links: [
      { label: "NCLEX USA",              href: "/pathways/nclex-usa" },
      { label: "NCLEX Canada",           href: "/pathways/nclex-canada" },
      { label: "NMC-UK",                 href: "/pathways/nmc-uk" },
      { label: "AURN Program",           href: "/pathways/aurn-program" },
      { label: "Ireland RN",             href: "/pathways/ireland-rn" },
      { label: "New Zealand RN",         href: "/pathways/new-zealand-rn" },
      { label: "Germany Nursing",        href: "/pathways/germany-nursing" },
      { label: "View all pathways",        href: "/pathways" },
    ],
  },
  {
    heading: "Quick links",
    links: [
      { label: "Jobs",      href: "/jobs" },
      { label: "Webinars",  href: "/webinars" },
      { label: "About",     href: "/about" },
      { label: "Enroll",    href: "/enroll" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      {/* Gold accent strip */}
      <div className="h-[3px] bg-gold" />

      <div className="max-w-7xl mx-auto px-4 tablet:px-6 desktop:px-8 py-16">
        <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-5 gap-10">

          {/* Brand column */}
          <div className="desktop:col-span-2">
            <Logo className="mb-5 [&_span]:text-white [&_span]:text-2xl [&_span]:font-extrabold" />
            <p className="text-sm text-white/70 leading-relaxed max-w-[260px]">
              A global career accelerator that builds clear pathways for healthcare
              professionals. We support nurses around the world from licensure to
              global career success — one-stop credentialing, licensure, training,
              employment, and immigration. Headquartered in Nairobi, operating globally.
            </p>

            {/* Contact */}
            <div className="mt-6 space-y-2 text-sm text-white/60">
              <p className="flex items-start gap-2">
                <MapPinIcon />
                Elgon Courts, Block A, Upper Hill, Nairobi
              </p>
              <a href="mailto:info@joinmlimani.com" className="flex items-start gap-2 hover:text-sky transition-colors duration-150">
                <EnvelopeIcon />
                info@joinmlimani.com
              </a>
              <a href="tel:+254798074778" className="flex items-start gap-2 hover:text-sky transition-colors duration-150">
                <PhoneIcon />
                +254 798 074 778
              </a>
            </div>

            {/* Social */}
            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="inline-flex w-9 h-9 rounded-full bg-white/10 items-center justify-center text-white hover:bg-gold transition-colors duration-150"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {navColumns.map(({ heading, links }) => (
            <div key={heading}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
                {heading}
              </h3>
              <ul className="space-y-2">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-sky transition-colors duration-150"
                    >
                      <ChevronRight />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Need help? card */}
          <div className="bg-gold/10 border border-gold/25 rounded-xl p-5 flex flex-col gap-4">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center shrink-0 text-gold">
              <SupportIcon />
            </div>
            <div>
              <p className="text-sm font-semibold text-white mb-1">Need help?</p>
              <p className="text-sm text-white/70 leading-relaxed">
                Our team is here to support you at every step of your journey.
              </p>
            </div>
            <a
              href="https://wa.me/254798074778"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-gold text-ink text-sm font-semibold hover:bg-gold/90 transition-colors duration-150"
            >
              Contact us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col tablet:flex-row items-start tablet:items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Mlimani. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-xs text-white/40 hover:text-sky transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
