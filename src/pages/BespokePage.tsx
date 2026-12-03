import { FormEvent, useEffect, useState } from "react";
import { buildWhatsAppUrl, PHONE_DISPLAY } from "../data/atelierData";

interface BespokePageProps {
  initialCategory?: string;
  initialNote?: string;
}

const BESPOKE_STEPS = [
  {
    step: "01.",
    title: "Consultation & Cloth Sourcing",
    desc: "Bring your own fabric or let our stylists recommend Senator wool, Aso-Oke, silk mikado, damask, or crisp Egyptian cotton poplin matched to your occasion.",
  },
  {
    step: "02.",
    title: "Precision Measurement",
    desc: "Visit 4 Onikoko Road, Panseke for 18-point anatomical measuring, or enter your remote measurements directly using our guided sizing fields.",
  },
  {
    step: "03.",
    title: "Cut, Stitch & Embroidery",
    desc: "Individualized pattern drafting, reinforced collar stands, balanced sleeve pitch, clean internal seams, and hand-finished hems.",
  },
  {
    step: "04.",
    title: "Fitting & Doorstep Delivery",
    desc: "Final inspection, steam pressing, protective garment bagging, and timely studio pickup or direct doorstep dispatch.",
  },
];

const CAPABILITIES = [
  {
    title: "Grand Agbada & Ceremonial Sets",
    turnaround: "7 – 14 Days",
    detail:
      "Three-piece Agbada with custom chest and pocket embroidery, inner tunic, and tailored sokoto trousers.",
  },
  {
    title: "Senator Kaftans & Two-Piece Casuals",
    turnaround: "5 – 7 Days",
    detail:
      "Sharp minimalist collars, concealed plackets, cufflink/button detailing, and structured trousers.",
  },
  {
    title: "Couture Gowns & Aso-Ebi",
    turnaround: "7 – 14 Days",
    detail:
      "Corset-structured bodices, contoured silhouettes, Ankara or lace fusion, and reception dresses.",
  },
  {
    title: "Crisp Tailored Shirts & Group Orders",
    turnaround: "3 – 7 Days",
    detail:
      "Corporate and casual shirts cut to neck and sleeve length, plus coordinated wedding and family sets.",
  },
];

export function BespokePage({
  initialCategory,
  initialNote,
}: BespokePageProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState(
    initialCategory || "Bespoke Agbada (3-Piece)"
  );
  const [targetDate, setTargetDate] = useState("");
  const [fabric, setFabric] = useState(
    "Undecided — Help me choose & source fabric"
  );
  const [fitting, setFitting] = useState(
    "In-Atelier Fitting (4 Onikoko Rd, Panseke)"
  );
  const [shoulder, setShoulder] = useState("");
  const [chest, setChest] = useState("");
  const [waist, setWaist] = useState("");
  const [length, setLength] = useState("");
  const [notes, setNotes] = useState(initialNote || "");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState<{
    refCode: string;
    waUrl: string;
    summary: string;
  } | null>(null);

  useEffect(() => {
    if (initialCategory) setCategory(initialCategory);
    if (initialNote) setNotes(initialNote);
  }, [initialCategory, initialNote]);

  const showRemoteMeasurements = fitting.includes("Remote");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !phone.trim()) {
      setErrorMsg("Please enter your full name and phone or WhatsApp number.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setErrorMsg("Please enter a valid phone or WhatsApp number.");
      return;
    }

    const refCode = `AC-BSP-${Math.floor(1000 + Math.random() * 9000)}`;
    const measureLine = showRemoteMeasurements
      ? `\nMeasurements: Shoulder=${shoulder || "-"}, Chest=${chest || "-"}, Waist=${waist || "-"}, Length=${length || "-"}`
      : "";

    const msg = `Hello Adequate Couture,\nBESPOKE COMMISSION BRIEF (${refCode})\nName: ${name.trim()}\nPhone: ${phone.trim()}\nGarment: ${category}\nTarget Date: ${targetDate || "Flexible"}\nFabric: ${fabric}\nFitting: ${fitting}${measureLine}\nNotes: ${notes.trim() || "None"}`;

    setSubmitted({
      refCode,
      waUrl: buildWhatsAppUrl(msg),
      summary: `Reference ${refCode} prepared for ${name.trim()} (${category}).`,
    });
  };

  return (
    <div>
      {/* Page Banner */}
      <section className="border-b-2 border-[#B58D46] bg-[#161513] py-16 text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
            Custom Tailoring &amp; Style Advisory
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-[#FAF7F2] sm:text-6xl">
            Bespoke Services
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CFC7BA]">
            Every stitch tailored around your posture, fabric preference, and
            event calendar. Experience guided cloth selection, clean internal
            craftsmanship, and punctual doorstep delivery.
          </p>
        </div>
      </section>

      {/* 4-Stage Bespoke Workflow */}
      <section className="border-b border-[#161513]/10 bg-[#F2ECE1] py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
            From Brief to Doorstep
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-[#161513]">
            Our 4-Stage Bespoke Workflow
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {BESPOKE_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-lg border border-[#161513]/12 border-t-2 border-t-[#B58D46] bg-[#FAF7F2] p-6"
              >
                <div className="font-display text-3xl font-semibold text-[#8F6B2D] tabular-nums">
                  {item.step}
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#161513]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5A534A]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities + Interactive Commissioning Form */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
              Tailoring Capabilities
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#161513]">
              Garments &amp; Typical Turnaround
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A534A]">
              Whether outfitting a groom and groomsmen party, refreshing
              executive Kaftans, or commissioning an occasion gown, we assign
              dedicated bench hours so your garments arrive on time.
            </p>

            <div className="mt-8 space-y-4">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.title}
                  className="rounded-lg border border-[#161513]/12 bg-white p-5"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold text-[#161513]">
                      {cap.title}
                    </h3>
                    <span className="whitespace-nowrap shrink-0 font-mono text-xs tabular-nums text-[#8F6B2D]">
                      {cap.turnaround}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#5A534A]">{cap.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#161513]/12 bg-white p-7 sm:p-9 lg:col-span-7">
            <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
              Direct Commissioning Desk
            </p>
            <h3 className="mt-2 font-display text-3xl font-semibold text-[#161513]">
              Request Bespoke Tailoring
            </h3>
            <p className="mt-1.5 text-sm text-[#5A534A]">
              Complete your brief below to prepare a structured consultation
              ticket for our WhatsApp fitting line ({PHONE_DISPLAY}).
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="b-name"
                    className="block text-xs font-semibold text-[#161513]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="b-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tunde Adebayo"
                    className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="b-phone"
                    className="block text-xs font-semibold text-[#161513]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="b-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 80..."
                    className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="b-category"
                    className="block text-xs font-semibold text-[#161513]"
                  >
                    Garment Category *
                  </label>
                  <select
                    id="b-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                  >
                    <option value="Bespoke Agbada (3-Piece)">
                      Bespoke Agbada (3-Piece)
                    </option>
                    <option value="Tailored Kaftan">Tailored Kaftan</option>
                    <option value="Couture Gown / Aso-Ebi">
                      Couture Gown / Aso-Ebi
                    </option>
                    <option value="Crisp Tailored Shirt">
                      Crisp Tailored Shirt
                    </option>
                    <option value="Two-Piece Casuals">Two-Piece Casuals</option>
                    <option value="Group / Wedding Party">
                      Group / Wedding Party
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="b-date"
                    className="block text-xs font-semibold text-[#161513]"
                  >
                    Target Event / Delivery Date
                  </label>
                  <input
                    id="b-date"
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="b-fabric"
                  className="block text-xs font-semibold text-[#161513]"
                >
                  Fabric Arrangement
                </label>
                <select
                  id="b-fabric"
                  value={fabric}
                  onChange={(e) => setFabric(e.target.value)}
                  className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                >
                  <option value="Undecided — Help me choose & source fabric">
                    Undecided — Help me choose &amp; source fabric
                  </option>
                  <option value="I already have my fabric ready for drop-off/dispatch">
                    I already have my fabric ready for drop-off/dispatch
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="b-fitting"
                  className="block text-xs font-semibold text-[#161513]"
                >
                  Measurement Preference
                </label>
                <select
                  id="b-fitting"
                  value={fitting}
                  onChange={(e) => setFitting(e.target.value)}
                  className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                >
                  <option value="In-Atelier Fitting (4 Onikoko Rd, Panseke)">
                    Book In-Atelier Measuring (4 Onikoko Rd, Panseke)
                  </option>
                  <option value="Submit Remote Measurements Now">
                    Enter Remote Measurements Now
                  </option>
                  <option value="Home/Office Visit Request (Abeokuta)">
                    Request Home/Office Measuring (Abeokuta)
                  </option>
                </select>
              </div>

              {showRemoteMeasurements && (
                <div className="rounded border border-dashed border-[#161513]/30 bg-[#F2ECE1] p-4">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#8F6B2D]">
                    Remote Measurements (Inches)
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <div>
                      <label
                        htmlFor="m-shoulder"
                        className="block text-xs font-medium text-[#161513]"
                      >
                        Shoulder
                      </label>
                      <input
                        id="m-shoulder"
                        type="text"
                        value={shoulder}
                        onChange={(e) => setShoulder(e.target.value)}
                        placeholder='18.5"'
                        className="mt-1 w-full rounded border border-[#161513]/20 bg-white px-2.5 py-2 text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="m-chest"
                        className="block text-xs font-medium text-[#161513]"
                      >
                        Chest / Bust
                      </label>
                      <input
                        id="m-chest"
                        type="text"
                        value={chest}
                        onChange={(e) => setChest(e.target.value)}
                        placeholder='42"'
                        className="mt-1 w-full rounded border border-[#161513]/20 bg-white px-2.5 py-2 text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="m-waist"
                        className="block text-xs font-medium text-[#161513]"
                      >
                        Waist
                      </label>
                      <input
                        id="m-waist"
                        type="text"
                        value={waist}
                        onChange={(e) => setWaist(e.target.value)}
                        placeholder='34"'
                        className="mt-1 w-full rounded border border-[#161513]/20 bg-white px-2.5 py-2 text-sm tabular-nums"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="m-length"
                        className="block text-xs font-medium text-[#161513]"
                      >
                        Length
                      </label>
                      <input
                        id="m-length"
                        type="text"
                        value={length}
                        onChange={(e) => setLength(e.target.value)}
                        placeholder='36" / 41"'
                        className="mt-1 w-full rounded border border-[#161513]/20 bg-white px-2.5 py-2 text-sm tabular-nums"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="b-notes"
                  className="block text-xs font-semibold text-[#161513]"
                >
                  Style Notes, Colour &amp; Delivery Address
                </label>
                <textarea
                  id="b-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe preferred colour, embroidery details, neckline, or delivery location..."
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
                Prepare Bespoke Brief
              </button>
            </form>

            {submitted && (
              <div
                role="status"
                className="mt-6 rounded-lg border border-[#246A46]/35 bg-[#246A46]/8 p-6"
              >
                <h4 className="font-display text-2xl font-semibold text-[#246A46]">
                  Bespoke Brief Ready · {submitted.refCode}
                </h4>
                <p className="mt-1.5 text-sm text-[#161513]">
                  {submitted.summary} Click below to send directly to our
                  fitting desk.
                </p>
                <a
                  href={submitted.waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-11 items-center justify-center rounded bg-[#1F7A4D] px-6 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#18633E]"
                >
                  Send Brief to WhatsApp ({PHONE_DISPLAY})
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
