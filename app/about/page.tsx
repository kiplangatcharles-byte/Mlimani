import type { Metadata } from "next";
import team from "@/content/team.json";
import PhotoSlot from "@/components/PhotoSlot";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mlimani is a global career accelerator building clear pathways for healthcare professionals — from licensure to global career success. Headquartered in Nairobi, operating globally.",
};

const contact = {
  address: "Elgon Courts, Block A, Upper Hill, Nairobi",
  phone: "+254 798 074 778",
  email: "info@joinmlimani.com",
};

export default function AboutPage() {
  return (
    <>
      {/* Page hero */}
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-16 desktop:py-24 border-b border-stroke">
        <div className="max-w-5xl mx-auto grid grid-cols-1 desktop:grid-cols-2 gap-8 desktop:gap-12 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-4">
              About
            </p>
            <h1
              className="text-4xl desktop:text-5xl font-bold text-ink mb-6 leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Who we are
            </h1>
            <p className="text-lg text-copy leading-relaxed">
              Mlimani is a global career accelerator that builds clear global pathways
              for healthcare professionals. We support and guide nurses around the world
              from licensure to global career success. We provide &ldquo;one-stop&rdquo;
              credentialing, licensure, training, employment, and immigration pathways.
              Headquartered in Nairobi, and operating globally.
            </p>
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

      {/* Gold accent strip */}
      <div className="h-[3px] bg-gold" />

      {/* Team */}
      <section className="bg-mist px-4 tablet:px-6 desktop:px-8 py-16">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-3">
            Team
          </p>
          <h2
            className="text-2xl font-bold text-ink mb-10"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Our team
          </h2>
          <div className="grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-3 gap-4">
            {team.map(({ name, role }) => (
              <div
                key={name}
                className="bg-white rounded-[0.75rem] border border-stroke px-6 py-8 flex flex-col items-center text-center gap-4 hover:border-sky hover:shadow-md hover:-translate-y-0.5 transition-all duration-150"
              >
                <PhotoSlot
                  alt=""
                  variant="avatar"
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <p className="font-semibold text-ink">{name}</p>
                  {role && (
                    <span className="inline-flex items-center mt-2 px-2.5 py-1 rounded-full bg-gold/10 text-gold text-xs font-semibold">
                      {role}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-white px-4 tablet:px-6 desktop:px-8 py-10 border-t border-stroke">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-widest text-sky mb-3">
            Contact
          </p>
          <h2
            className="text-2xl font-bold text-ink mb-6"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Get in touch
          </h2>

          <div className="flex flex-col desktop:flex-row gap-6">
            {/* Address card */}
            <div className="shrink-0 bg-white rounded-[0.75rem] border border-stroke p-5 flex flex-col gap-3 desktop:w-64">
              <p className="flex items-start gap-2 text-sm text-copy">
                <svg
                  className="w-4 h-4 mt-0.5 shrink-0 text-sky"
                  fill="none"
                  viewBox="0 0 16 16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 1.5a4.5 4.5 0 014.5 4.5c0 3.5-4.5 8.5-4.5 8.5S3.5 9.5 3.5 6A4.5 4.5 0 018 1.5z" />
                  <circle cx="8" cy="6" r="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {contact.address}
              </p>
              <a href={`tel:${contact.phone}`} className="text-sm text-copy hover:text-sky transition-colors">
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`} className="text-sm text-copy hover:text-sky transition-colors">
                {contact.email}
              </a>
            </div>

            {/* Embedded map */}
            <div className="w-full rounded-xl overflow-hidden border border-stroke" style={{ aspectRatio: "16/9", minHeight: "240px" }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127641.49505188737!2d36.65428209726563!3d-1.296614199999974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10ea65a46c93%3A0x61c1145b8111e303!2sElgon%20Court%20Apartments!5e0!3m2!1sen!2ske!4v1781700789816!5m2!1sen!2ske"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mlimani office — Elgon Courts, Upper Hill, Nairobi"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
