import { CheckCircle2 } from "lucide-react";
import {
  BUSINESS_INFO,
  PageId,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "../data/atelierData";

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Banner */}
      <section className="border-b-2 border-[#B58D46] bg-[#161513] py-16 text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
            Atelier Identity &amp; Verified Background
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-[#FAF7F2] sm:text-6xl">
            About Adequate Couture
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CFC7BA]">
            Rooted in Abeokuta’s proud textile heritage, Adequate Couture unites
            timeless Nigerian tailoring craftsmanship, attentive style
            advisory, and disciplined fashion training.
          </p>
        </div>
      </section>

      {/* Story + Verified Business Credentials */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
              Our Story &amp; Ethos
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#161513]">
              Crafting Confidence, One Seam at a Time
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5A534A]">
              <p>
                Operating from our studio at No. 4 Onikoko Road, Panseke,
                Abeokuta,{" "}
                <strong className="font-semibold text-[#161513]">
                  ADEQUATE COUTURE
                </strong>{" "}
                was established to uphold dependable bespoke tailoring and
                refined ready-to-wear in Ogun State and across Nigeria.
              </p>
              <p>
                Many patrons arrive with an upcoming celebration or formal
                engagement yet remain undecided on cloth weight, colour palette,
                or silhouette. Our team steps in with thoughtful style
                direction, crisp pattern cutting, and clean sewing lines that
                hold up under close inspection.
              </p>
              <p>
                Through our{" "}
                <strong className="font-semibold text-[#161513]">
                  Fashion Academy
                </strong>
                , we pass those exact principles to aspiring designers and
                tailors—instilling neat internal finishing, honest client
                communication, and punctual delivery.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-[#161513]/10 bg-[#F2ECE1] p-5">
                <div className="font-display text-3xl font-semibold text-[#161513] tabular-nums">
                  {BUSINESS_INFO.rating} / 5.0 ★
                </div>
                <p className="mt-1 text-sm text-[#5A534A]">
                  Verified rating across {BUSINESS_INFO.reviewCount} Google
                  Business reviews
                </p>
              </div>
              <div className="rounded-lg border border-[#161513]/10 bg-[#F2ECE1] p-5">
                <div className="font-display text-3xl font-semibold text-[#161513] tabular-nums">
                  6 Days / Week
                </div>
                <p className="mt-1 text-sm text-[#5A534A]">
                  Active production, fittings &amp; training in Panseke
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate("bespoke")}
                className="inline-flex h-11 items-center justify-center rounded bg-[#161513] px-6 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors hover:bg-[#2E2A25]"
              >
                Book Bespoke Fitting
              </button>
              <button
                type="button"
                onClick={() => onNavigate("contact")}
                className="inline-flex h-11 items-center justify-center rounded border border-[#161513]/25 px-6 text-xs font-semibold tracking-wider text-[#161513] uppercase transition-colors hover:border-[#161513]"
              >
                Visit Panseke Studio
              </button>
            </div>
          </div>

          {/* Verified Business Credentials Table */}
          <div className="rounded-lg border border-[#161513]/12 border-t-2 border-t-[#B58D46] bg-white p-7 sm:p-9 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#161513]/10 pb-5">
              <h3 className="font-display text-3xl font-semibold text-[#161513]">
                Verified Business Profile
              </h3>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#246A46]">
                <CheckCircle2 className="h-4 w-4" />
                <span>Verified Public Listing</span>
              </span>
            </div>

            <dl className="divide-y divide-[#161513]/10 text-sm">
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#5A534A]">
                  Trade Name
                </dt>
                <dd className="font-semibold text-[#161513] sm:col-span-2">
                  {BUSINESS_INFO.tradeName}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#5A534A]">
                  Brand Ethos
                </dt>
                <dd className="text-[#161513] sm:col-span-2">
                  {BUSINESS_INFO.tagline}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#5A534A]">
                  Studio Address
                </dt>
                <dd className="text-[#161513] sm:col-span-2">
                  {BUSINESS_INFO.address}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#5A534A]">
                  Phone &amp; WhatsApp
                </dt>
                <dd className="sm:col-span-2">
                  <a
                    href={`tel:${PHONE_TEL}`}
                    className="font-mono tabular-nums text-[#161513] underline underline-offset-4 hover:text-[#8F6B2D]"
                  >
                    {PHONE_DISPLAY}
                  </a>{" "}
                  <span className="text-[#5A534A]">(0806 688 6053)</span>
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#5A534A]">
                  Garment Lines
                </dt>
                <dd className="text-[#161513] sm:col-span-2">
                  Agbada, Kaftan, Casuals, Shirts, Gowns — Ready-to-Wear &amp;
                  Bespoke Tailoring
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#5A534A]">
                  Training Arm
                </dt>
                <dd className="text-[#161513] sm:col-span-2">
                  Adequate Couture Fashion Academy (Hands-On Practical Training)
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#5A534A]">
                  Opening Hours
                </dt>
                <dd className="space-y-1 font-mono text-xs tabular-nums text-[#161513] sm:col-span-2">
                  {BUSINESS_INFO.hours.map((slot) => (
                    <div key={slot.days} className="flex justify-between gap-4">
                      <span className="font-sans text-sm text-[#5A534A]">
                        {slot.days}
                      </span>
                      <span>{slot.time}</span>
                    </div>
                  ))}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#5A534A]">
                  Client Rating
                </dt>
                <dd className="font-semibold tabular-nums text-[#161513] sm:col-span-2">
                  {BUSINESS_INFO.rating} ★ across {BUSINESS_INFO.reviewCount}{" "}
                  Google Business Reviews
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 pt-3.5 sm:grid-cols-3 sm:gap-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-[#5A534A]">
                  Official Channels
                </dt>
                <dd className="sm:col-span-2">
                  <a
                    href={BUSINESS_INFO.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8F6B2D] underline underline-offset-4 hover:text-[#161513]"
                  >
                    Linktree Official Hub (@adequatecouture2024) — Instagram,
                    Threads &amp; WhatsApp
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
