import { FormEvent, useRef, useState } from "react";
import {
  ACADEMY_TRACKS,
  buildWhatsAppUrl,
  BUSINESS_INFO,
  PHONE_DISPLAY,
} from "../data/atelierData";

export function AcademyPage() {
  const [academyImgError, setAcademyImgError] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedTrack, setSelectedTrack] = useState(
    `${ACADEMY_TRACKS[1].code}: ${ACADEMY_TRACKS[1].title} (${ACADEMY_TRACKS[1].duration})`
  );
  const [level, setLevel] = useState("Complete Beginner");
  const [schedule, setSchedule] = useState("Weekday Intensive (Mon – Fri)");
  const [goal, setGoal] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState<{
    refCode: string;
    waUrl: string;
    summary: string;
  } | null>(null);

  const enrolSectionRef = useRef<HTMLElement | null>(null);

  const handleSelectTrack = (trackLabel: string) => {
    setSelectedTrack(trackLabel);
    enrolSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !phone.trim()) {
      setErrorMsg("Please provide your full name and phone or WhatsApp number.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 7) {
      setErrorMsg("Please enter a valid phone or WhatsApp number.");
      return;
    }

    const refCode = `AC-ACAD-${Math.floor(1000 + Math.random() * 9000)}`;
    const msg = `Hello Adequate Couture Fashion Academy,\nSTUDENT ENROLMENT APPLICATION (${refCode})\nName: ${name.trim()}\nPhone: ${phone.trim()}\nTrack: ${selectedTrack}\nSkill Level: ${level}\nSchedule: ${schedule}\nGoals: ${goal.trim() || "Ready to learn"}`;

    setSubmitted({
      refCode,
      waUrl: buildWhatsAppUrl(msg),
      summary: `Application ${refCode} prepared for ${name.trim()} (${selectedTrack}).`,
    });
  };

  return (
    <div>
      {/* Page Banner */}
      <section className="border-b-2 border-[#B58D46] bg-[#182334] py-16 text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
            Professional Fashion Training · Abeokuta
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-[#FAF7F2] sm:text-6xl">
            Adequate Couture Fashion Academy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CFC7BA]">
            Hands-on, atelier-floor mentorship designed to transform beginners
            and emerging tailors into disciplined fashion designers capable of
            luxury finishing and sustainable fashion entrepreneurship.
          </p>
        </div>
      </section>

      {/* Studio Workshop Spotlight */}
      <section className="border-b border-[#161513]/10 bg-[#FAF7F2] py-14">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-lg border border-[#161513]/12 bg-[#161513]">
                {!academyImgError ? (
                  <img
                    src={BUSINESS_INFO.academyImage}
                    alt="Students pattern drafting and tailoring on industrial sewing machines inside the Adequate Couture Fashion Academy"
                    referrerPolicy="no-referrer"
                    onError={() => setAcademyImgError(true)}
                    className="aspect-[16/9] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/9] items-center justify-center p-10 text-center text-[#FAF7F2]">
                    <div>
                      <p className="font-display text-3xl text-[#B58D46]">
                        Hands-On Pattern &amp; Sewing Studio
                      </p>
                      <p className="mt-2 font-mono text-xs uppercase tracking-wider text-[#CFC7BA]">
                        4 Onikoko Road, Panseke, Abeokuta
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
                Learn Inside an Active Atelier
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-[#161513]">
                From First Stitch to Couture Standard
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5A534A]">
                Instead of crowded lecture halls, Adequate Couture trains small
                cohorts directly inside our Panseke studio. You learn real
                garment construction, clean internal finishing, client fitting
                etiquette, and punctual production habits from day one.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#161513]/10 pt-5">
                <div>
                  <div className="font-display text-2xl font-semibold text-[#161513]">
                    80% Practical
                  </div>
                  <p className="text-xs text-[#5A534A]">
                    Cutting table &amp; machine bench hours
                  </p>
                </div>
                <div>
                  <div className="font-display text-2xl font-semibold text-[#161513]">
                    3 Tracks
                  </div>
                  <p className="text-xs text-[#5A534A]">
                    3, 6 &amp; 9–12 month cohorts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Tracks */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
            Structured Curriculum
          </p>
          <h2 className="mt-2 font-display text-4xl font-semibold text-[#161513] sm:text-5xl">
            Choose Your Training Track
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {ACADEMY_TRACKS.map((track) => {
            const trackLabel = `${track.code}: ${track.title} (${track.duration})`;
            return (
              <article
                key={track.id}
                className={`flex flex-col rounded-lg bg-white p-7 sm:p-8 ${
                  track.featured
                    ? "border-2 border-[#B58D46]"
                    : "border border-[#161513]/12"
                }`}
              >
                <div className="font-mono text-xs uppercase tracking-wider text-[#8F6B2D]">
                  {track.code}
                </div>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#161513]">
                  {track.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-[#5A534A] tabular-nums">
                  {track.duration}
                </p>
                <p className="mt-3 text-sm text-[#5A534A]">{track.audience}</p>

                <ul className="mt-6 flex-1 space-y-2.5 border-t border-[#161513]/10 pt-5 text-sm text-[#161513]">
                  {track.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1 text-xs text-[#8F6B2D]"
                      >
                        ✦
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelectTrack(trackLabel)}
                  className={`mt-7 flex h-11 w-full items-center justify-center rounded text-xs font-semibold tracking-wider uppercase transition-colors ${
                    track.featured
                      ? "bg-[#161513] text-[#FAF7F2] hover:bg-[#2E2A25]"
                      : "border border-[#161513]/25 text-[#161513] hover:border-[#161513] hover:bg-[#161513]/5"
                  }`}
                >
                  Select Track &amp; Enrol
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* Enrolment Form & Logistics */}
      <section
        ref={enrolSectionRef}
        className="border-t border-[#161513]/10 bg-[#F2ECE1] py-16"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
                Admissions &amp; Schedule
              </p>
              <h2 className="mt-2 font-display text-4xl font-semibold text-[#161513]">
                Training Logistics at a Glance
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5A534A]">
                Admissions run on a rolling basis at our Panseke studio. Visit
                for a facility walkthrough or apply online to receive tuition
                details and upcoming intake dates.
              </p>

              <div className="mt-7 space-y-4">
                <div className="rounded-lg border border-[#161513]/10 bg-[#FAF7F2] p-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#8F6B2D]">
                    Training Venue
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#161513]">
                    {BUSINESS_INFO.address}
                  </div>
                </div>
                <div className="rounded-lg border border-[#161513]/10 bg-[#FAF7F2] p-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#8F6B2D]">
                    Cohort Formats
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#161513]">
                    Weekday Intensive (Mon – Fri) · Saturday Executive Sessions
                  </div>
                </div>
                <div className="rounded-lg border border-[#161513]/10 bg-[#FAF7F2] p-5">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[#8F6B2D]">
                    Admissions Desk
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold text-[#161513] tabular-nums">
                    {PHONE_DISPLAY}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-[#161513]/12 bg-white p-7 sm:p-9 lg:col-span-7">
              <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
                Student Enrolment Form
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#161513]">
                Apply for Next Cohort
              </h3>
              <p className="mt-1.5 text-sm text-[#5A534A]">
                Submit your training interest below to receive tuition breakdown
                and studio orientation confirmation via WhatsApp.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="a-name"
                      className="block text-xs font-semibold text-[#161513]"
                    >
                      Applicant Full Name *
                    </label>
                    <input
                      id="a-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="a-phone"
                      className="block text-xs font-semibold text-[#161513]"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="a-phone"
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
                    htmlFor="a-track"
                    className="block text-xs font-semibold text-[#161513]"
                  >
                    Preferred Training Track *
                  </label>
                  <select
                    id="a-track"
                    value={selectedTrack}
                    onChange={(e) => setSelectedTrack(e.target.value)}
                    className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                  >
                    {ACADEMY_TRACKS.map((track) => {
                      const val = `${track.code}: ${track.title} (${track.duration})`;
                      return (
                        <option key={track.id} value={val}>
                          {val}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="a-level"
                      className="block text-xs font-semibold text-[#161513]"
                    >
                      Current Skill Level
                    </label>
                    <select
                      id="a-level"
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                    >
                      <option value="Complete Beginner">Complete Beginner</option>
                      <option value="Basic / Self-Taught">
                        Basic / Self-Taught
                      </option>
                      <option value="Practicing Tailor Upskilling">
                        Practicing Tailor Upskilling
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="a-schedule"
                      className="block text-xs font-semibold text-[#161513]"
                    >
                      Preferred Schedule
                    </label>
                    <select
                      id="a-schedule"
                      value={schedule}
                      onChange={(e) => setSchedule(e.target.value)}
                      className="mt-1.5 w-full rounded border border-[#161513]/25 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#161513] focus:border-[#8F6B2D] focus:bg-white focus:outline-none"
                    >
                      <option value="Weekday Intensive (Mon – Fri)">
                        Weekday Intensive (Mon – Fri)
                      </option>
                      <option value="Saturday Executive Cohort">
                        Saturday Executive Cohort
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="a-goal"
                    className="block text-xs font-semibold text-[#161513]"
                  >
                    What would you like to master?
                  </label>
                  <textarea
                    id="a-goal"
                    rows={3}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="e.g. Menswear Agbada & Kaftan tailoring, bridal gowns, or launching my own ready-to-wear label..."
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
                  Submit Academy Application
                </button>
              </form>

              {submitted && (
                <div
                  role="status"
                  className="mt-6 rounded-lg border border-[#246A46]/35 bg-[#246A46]/8 p-6"
                >
                  <h4 className="font-display text-2xl font-semibold text-[#246A46]">
                    Application Prepared · {submitted.refCode}
                  </h4>
                  <p className="mt-1.5 text-sm text-[#161513]">
                    {submitted.summary} Send via WhatsApp to receive tuition
                    fees and intake dates.
                  </p>
                  <a
                    href={submitted.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex h-11 items-center justify-center rounded bg-[#1F7A4D] px-6 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#18633E]"
                  >
                    Send Application via WhatsApp ({PHONE_DISPLAY})
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
