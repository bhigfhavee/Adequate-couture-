import { useState } from "react";
import { GarmentPlate } from "../components/GarmentPlate";
import {
  BUSINESS_INFO,
  CLIENT_REVIEWS,
  COLLECTION_PIECES,
  CollectionPiece,
  PageId,
} from "../data/atelierData";

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onInspectPiece: (piece: CollectionPiece) => void;
}

export function HomePage({ onNavigate, onInspectPiece }: HomePageProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const featuredPieces = COLLECTION_PIECES.filter((p) => p.featured);

  return (
    <div>
      {/* Editorial Split Hero */}
      <section className="border-b border-[#161513]/10 bg-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
                Panseke, Abeokuta · Bespoke Atelier &amp; Academy
              </p>

              <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.05] tracking-tight text-[#161513] sm:text-6xl lg:text-[4.25rem]">
                Style. Craft.{" "}
                <span className="italic font-medium text-[#8F6B2D]">
                  Excellence.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A534A] sm:text-lg">
                Adequate Couture is a bespoke Nigerian fashion house and
                training studio crafting architectural Agbada, precision-cut
                Kaftans, crisp Shirts, Casuals, and Couture Gowns—finished neatly
                and delivered on schedule.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate("bespoke")}
                  className="inline-flex h-12 items-center justify-center whitespace-nowrap shrink-0 rounded bg-[#161513] px-7 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors duration-200 hover:bg-[#2E2A25]"
                >
                  Commission Bespoke Piece
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate("collections")}
                  className="inline-flex h-12 items-center justify-center whitespace-nowrap shrink-0 rounded border border-[#161513]/25 px-6 text-xs font-semibold tracking-wider text-[#161513] uppercase transition-colors duration-200 hover:border-[#161513] hover:bg-[#161513]/5"
                >
                  Explore Collections
                </button>
              </div>
            </div>

            {/* Right Editorial Studio Visual */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-lg border border-[#161513]/12 bg-[#161513]">
                {!heroImgError ? (
                  <img
                    src={BUSINESS_INFO.heroImage}
                    alt="Adequate Couture bespoke Nigerian fashion atelier featuring embroidered Agbada and fine wool bolts"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="h-full w-full object-cover lg:min-h-[460px]"
                  />
                ) : (
                  <div className="flex h-full min-h-[360px] flex-col items-center justify-center p-10 text-center text-[#FAF7F2]">
                    <span className="font-display text-3xl text-[#B58D46]">
                      ADEQUATE COUTURE
                    </span>
                    <span className="mt-2 font-mono text-xs tracking-widest uppercase text-[#CFC7BA]">
                      Bespoke Atelier · Panseke, Abeokuta
                    </span>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#161513]/85 via-[#161513]/35 to-transparent p-6 text-[#FAF7F2]">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#B58D46] uppercase">
                    At the Cutting Table · No. 4 Onikoko Road
                  </p>
                  <p className="mt-1 text-sm text-[#FAF7F2]/90">
                    Guided cloth selection, 18-point anatomical measuring, and
                    timely doorstep delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Studio Metrics & Specialties Strip */}
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#161513]/12 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="font-display text-3xl font-semibold text-[#161513] tabular-nums">
                5.0 ★
              </div>
              <p className="mt-1 text-sm text-[#5A534A]">
                Rated across 41 verified client reviews
              </p>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-[#161513]">
                Bespoke &amp; RTW
              </div>
              <p className="mt-1 text-sm text-[#5A534A]">
                Agbada, Kaftan, Casuals, Shirts &amp; Gowns
              </p>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-[#161513]">
                Fashion Academy
              </div>
              <p className="mt-1 text-sm text-[#5A534A]">
                Practical studio mentorship in Abeokuta
              </p>
            </div>
            <div>
              <div className="font-display text-3xl font-semibold text-[#161513]">
                Doorstep Delivery
              </div>
              <p className="mt-1 text-sm text-[#5A534A]">
                Dependable dispatch within Nigeria &amp; beyond
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Designs Grid */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#161513]/10 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
              Signature Showcase
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#161513] sm:text-5xl">
              Featured Designs
            </h2>
            <p className="mt-3 text-base text-[#5A534A]">
              Ceremonial Agbada, tailored Senator Kaftans, crisp poplin shirts,
              and structured occasion gowns—available ready-to-wear or tailored
              exclusively to your measurements.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("collections")}
            className="whitespace-nowrap shrink-0 border-b border-[#161513] pb-1 text-xs font-semibold tracking-wider text-[#161513] uppercase transition-colors hover:border-[#8F6B2D] hover:text-[#8F6B2D]"
          >
            View Full Portfolio &rarr;
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {featuredPieces.map((piece) => (
            <article
              key={piece.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#161513]/12 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B58D46]"
            >
              <GarmentPlate piece={piece} className="aspect-[3/4] w-full" />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#8F6B2D] uppercase">
                  <span>{piece.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{piece.edition}</span>
                </div>
                <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#161513]">
                  {piece.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A534A]">
                  {piece.fabric}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#161513]/10 pt-4">
                  <span className="font-mono text-xs text-[#5A534A]">
                    {piece.availability}
                  </span>
                  <button
                    type="button"
                    onClick={() => onInspectPiece(piece)}
                    className="whitespace-nowrap shrink-0 text-xs font-semibold tracking-wider text-[#161513] uppercase transition-colors hover:text-[#8F6B2D]"
                  >
                    Inspect &amp; Order
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Craft Pillars + Verified Client Praise */}
      <section className="border-y border-[#161513]/10 bg-[#F2ECE1] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
              The Adequate Standard
            </p>
            <h2 className="mt-2 font-display text-4xl font-semibold text-[#161513] sm:text-5xl">
              Built on Style Advisory, Neat Stitching &amp; Punctual Delivery
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="rounded-lg border border-[#161513]/10 bg-[#FAF7F2] p-7">
              <div className="font-mono text-xs text-[#8F6B2D]">01.</div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#161513]">
                Guided Fabric &amp; Style Selection
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A534A]">
                Even when you have not decided on cloth weight or silhouette,
                our stylists recommend complementary fabrics and cuts that suit
                your posture and occasion.
              </p>
            </div>

            <div className="rounded-lg border border-[#161513]/10 bg-[#FAF7F2] p-7">
              <div className="font-mono text-xs text-[#8F6B2D]">02.</div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#161513]">
                Clean Sewing Architecture
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A534A]">
                Every collar stand, Agbada placket, shoulder seam, and gown
                bodice dart is balanced, neatly lined, and steam-pressed for
                lasting drape.
              </p>
            </div>

            <div className="rounded-lg border border-[#161513]/10 bg-[#FAF7F2] p-7">
              <div className="font-mono text-xs text-[#8F6B2D]">03.</div>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#161513]">
                Timely Doorstep Dispatch
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A534A]">
                We honour wedding and ceremony timelines with disciplined
                studio scheduling and reliable doorstep delivery across Abeokuta
                and nationwide.
              </p>
            </div>
          </div>

          {/* Adjacent Client Proof */}
          <div className="mt-14 rounded-lg bg-[#161513] p-8 text-[#FAF7F2] lg:p-12">
            <div className="flex flex-col justify-between gap-4 border-b border-[#FAF7F2]/12 pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
                  5.0 ★ Rating · 41 Verified Reviews
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#FAF7F2]">
                  Words from Returning Patrons
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="whitespace-nowrap shrink-0 text-xs font-semibold tracking-wider text-[#B58D46] uppercase transition-colors hover:text-[#FAF7F2]"
              >
                Verified Business Profile &rarr;
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
              {CLIENT_REVIEWS.map((review, index) => (
                <blockquote
                  key={index}
                  className="flex flex-col justify-between border-t border-[#FAF7F2]/12 pt-5 lg:border-t-0 lg:pt-0"
                >
                  <p className="font-display text-xl italic leading-relaxed text-[#FAF7F2]/95">
                    “{review.quote}”
                  </p>
                  <footer className="mt-5 font-mono text-[11px] tracking-wider text-[#CFC7BA] uppercase">
                    ★★★★★ · {review.author} · {review.context}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dual Pathway: Bespoke & Fashion Academy */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-lg border border-[#161513]/12 bg-white p-8 sm:p-10">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#8F6B2D] uppercase">
                Custom Tailoring Desk
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#161513]">
                Commission Your Next Custom Outfit
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A534A]">
                Book an in-studio measuring session at 4 Onikoko Road, Panseke
                or submit remote measurements and fabric notes directly from
                your phone.
              </p>
            </div>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigate("bespoke")}
                className="inline-flex h-11 items-center justify-center whitespace-nowrap shrink-0 rounded bg-[#161513] px-6 text-xs font-semibold tracking-wider text-[#FAF7F2] uppercase transition-colors hover:bg-[#2E2A25]"
              >
                Start Bespoke Brief
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg bg-[#182334] p-8 text-[#FAF7F2] sm:p-10">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
                Professional Fashion Training
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold text-[#FAF7F2]">
                Enrol in the Adequate Couture Fashion Academy
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CFC7BA]">
                Learn pattern drafting, menswear Kaftan &amp; Agbada tailoring,
                corsetry, and couture finishing directly inside an active
                Abeokuta fashion studio.
              </p>
            </div>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigate("academy")}
                className="inline-flex h-11 items-center justify-center whitespace-nowrap shrink-0 rounded bg-[#B58D46] px-6 text-xs font-semibold tracking-wider text-[#161513] uppercase transition-colors hover:bg-[#C79F56]"
              >
                Explore Training Tracks
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
