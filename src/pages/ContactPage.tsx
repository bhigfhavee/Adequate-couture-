import { Check, Copy, MapPin, Phone } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import {
  AtelierHoursStatus,
  buildWhatsAppUrl,
  BUSINESS_INFO,
  getAtelierStatusWAT,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "../data/atelierData";

export function ContactPage() {
  const [status, setStatus] = useState<AtelierHoursStatus>(() =>
    getAtelierStatusWAT()
  );
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Bespoke Tailoring & Consultation");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState<{
    waUrl: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getAtelierStatusWAT());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(PHONE_TEL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg("Please fill in your name, phone number, and message.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setErrorMsg("Please provide a valid phone or WhatsApp number.");
      return;
    }

    const msg = `Hello Adequate Couture,\nWEBSITE ENQUIRY — ${subject}\nName: ${name.trim()}\nPhone: ${phone.trim()}\nMessage: ${message.trim()}`;

    setSubmitted({
      waUrl: buildWhatsAppUrl(msg),
      summary: `Thank you, ${name.trim()}. Your ${subject.toLowerCase()} enquiry is ready to send via WhatsApp.`,
    });
  };

  return (
    <div>
      {/* Page Banner */}
      <section className="border-b-2 border-[#B58D46] bg-[#161513] py-16 text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
            Atelier Concierge · Abeokuta
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-[#FAF7F2] sm:text-6xl">
            Contact &amp; Location
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CFC7BA]">
            Connect directly with Adequate Couture via WhatsApp for fittings,
            ready-to-wear stock checks, academy admissions, or doorstep delivery
            logistics.
          </p>
        </div>
      </section>

      {/* Contact Channels + Enquiry Form */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left Column: WhatsApp + Physical Studio Card */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-lg border border-[#B58D46]/40 bg-[#161513] p-7 text-[#FAF7F2]">
              <p className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
                Fastest Response Channel
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#FAF7F2]">
                WhatsApp &amp; Direct Call
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#CFC7BA]">
                Speak directly with our bespoke fitting and academy desk during
                studio hours or send a WhatsApp brief anytime.
              </p>

              <div className="mt-5 font-mono text-2xl font-medium tabular-nums text-[#B58D46]">
                {PHONE_DISPLAY}
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Adequate Couture, I would like to make an enquiry."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center whitespace-nowrap shrink-0 rounded bg-[#1F7A4D] px-5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#18633E]"
                >
                  Message on WhatsApp
                </a>
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded border border-[#FAF7F2]/30 px-4 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors hover:border-[#B58D46] hover:text-[#B58D46]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Studio</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap shrink-0 rounded border border-[#FAF7F2]/30 px-4 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors hover:border-[#B58D46] hover:text-[#B58D46]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#34D399]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-lg border border-[#161513]/12 bg-white p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
                    Atelier Location
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-[#161513]">
                    No. 4 Onikoko Road, Panseke
                  </h3>
                </div>
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#8F6B2D]" />
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#5A534A]">
                Panseke 111102, Abeokuta, Ogun State, Nigeria. Conveniently
                located off the Panseke commercial corridor for walk-in
                fittings, fabric drop-offs, and Academy visits.
              </p>

              <div className="mt-5 rounded border border-[#161513]/10 bg-[#F2ECE1] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161513]/10 pb-2.5">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#8F6B2D]">
                    Studio Schedule (WAT)
                  </span>
                  <span
                    className={`font-mono text-xs font-semibold ${
                      status.isOpen ? "text-[#246A46]" : "text-[#8F6B2D]"
                    }`}
                  >
                    {status.label} · {status.detail}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-sm">
                  {BUSINESS_INFO.hours.map((slot) => (
                    <div
                      key={slot.days}
                      className="flex justify-between gap-4"
                    >
                      <span className="text-[#5A534A]">{slot.days}</span>
                      <span className="font-mono text-xs tabular-nums text-[#161513]">
                        {slot.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center whitespace-nowrap shrink-0 rounded bg-[#161513] px-4 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors hover:bg-[#2E2A25]"
                >
                  Open in Google Maps &rarr;
                </a>
                <a
                  href={BUSINESS_INFO.linktreeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center justify-center whitespace-nowrap shrink-0 rounded border border-[#161513]/25 px-4 text-xs font-semibold tracking-wider text-[#161513] uppercase transition-colors hover:border-[#161513]"
                >
                  Instagram &amp; Threads
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="rounded-lg border border-[#161513]/12 bg-white p-7 sm:p-9 lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
              Send a Message
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#161513]">
              General &amp; Delivery Enquiry
            </h2>
            <p className="mt-1.5 text-sm text-[#5A534A]">
              Questions on Ready-to-Wear sizing, Aso-Ebi group orders, or
              Fashion Academy fees? Prepare your message below for immediate
              WhatsApp routing.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="c-name"
                    className="block text-xs font-semibold text-[#161513]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-phone"
                    className="block text-xs font-semibold text-[#161513]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234..."
                    className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="c-subject"
                  className="block text-xs font-semibold text-[#161513]"
                >
                  Enquiry Topic
                </label>
                <select
                  id="c-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                >
                  <option value="Bespoke Tailoring & Consultation">
                    Bespoke Tailoring &amp; Consultation
                  </option>
                  <option value="Ready-to-Wear Order & Availability">
                    Ready-to-Wear Order &amp; Availability
                  </option>
                  <option value="Fashion Academy Training & Fees">
                    Fashion Academy Training &amp; Fees
                  </option>
                  <option value="Doorstep Delivery / Order Tracking">
                    Doorstep Delivery / Order Tracking
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="c-message"
                  className="block text-xs font-semibold text-[#161513]"
                >
                  Message *
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message or enquiry here..."
                  className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                />
              </div>

              {errorMsg && (
                <p
                  role="alert"
                  className="rounded border border-[#A63429]/30 bg-[#A63429]/10 px-4 py-2.5 text-sm text-[#A63429]"
                >
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center rounded bg-[#161513] px-6 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors hover:bg-[#2E2A25]"
              >
                Prepare &amp; Send Enquiry
              </button>
            </form>

            {submitted && (
              <div
                role="status"
                className="mt-6 rounded-lg border border-[#246A46]/35 bg-[#246A46]/8 p-6"
              >
                <h4 className="font-display text-2xl font-semibold text-[#246A46]">
                  Enquiry Formatted
                </h4>
                <p className="mt-1.5 text-sm text-[#161513]">
                  {submitted.summary}
                </p>
                <a
                  href={submitted.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-11 items-center justify-center rounded bg-[#1F7A4D] px-6 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#18633E]"
                >
                  Dispatch on WhatsApp ({PHONE_DISPLAY})
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
