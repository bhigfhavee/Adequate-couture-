import { useMemo, useState } from "react";
import { GarmentPlate } from "../components/GarmentPlate";
import {
  COLLECTION_PIECES,
  CollectionPiece,
  GarmentCategory,
  GarmentEdition,
  PageId,
} from "../data/atelierData";

interface CollectionsPageProps {
  onInspectPiece: (piece: CollectionPiece) => void;
  onNavigate: (page: PageId) => void;
}

const CATEGORIES: ("All" | GarmentCategory)[] = [
  "All",
  "Agbada",
  "Kaftan",
  "Shirts & Casuals",
  "Gowns",
];

const EDITIONS: ("All" | GarmentEdition)[] = [
  "All",
  "Ready-to-Wear",
  "Bespoke",
];

export function CollectionsPage({
  onInspectPiece,
  onNavigate,
}: CollectionsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GarmentCategory
  >("All");
  const [selectedEdition, setSelectedEdition] = useState<
    "All" | GarmentEdition
  >("All");

  const filteredPieces = useMemo(() => {
    return COLLECTION_PIECES.filter((piece) => {
      const catMatch =
        selectedCategory === "All" || piece.category === selectedCategory;
      const edMatch =
        selectedEdition === "All" || piece.edition === selectedEdition;
      return catMatch && edMatch;
    });
  }, [selectedCategory, selectedEdition]);

  return (
    <div>
      {/* Page Banner */}
      <section className="border-b-2 border-[#B58D46] bg-[#161513] py-16 text-[#FAF7F2]">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-mono text-xs tracking-[0.16em] text-[#B58D46] uppercase">
            Portfolio &amp; Ready-to-Wear
          </p>
          <h1 className="mt-3 font-display text-5xl font-semibold text-[#FAF7F2] sm:text-6xl">
            The Collections
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CFC7BA]">
            Explore our signature Agbada, Kaftan, Tailored Casuals, Crisp
            Shirts, and Occasion Gowns—available for Ready-to-Wear dispatch or
            bespoke tailoring to your exact proportions.
          </p>
        </div>
      </section>

      {/* Filter Bar & Portfolio Grid */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#161513]/12 pb-6 lg:flex-row lg:items-center">
          {/* Category Segmented Filter */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F2ECE1] p-1"
            role="group"
            aria-label="Filter collections by garment category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#161513] text-[#FAF7F2]"
                      : "text-[#5A534A] hover:text-[#161513]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Edition Segmented Filter */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F2ECE1] p-1"
            role="group"
            aria-label="Filter collections by edition"
          >
            {EDITIONS.map((edition) => {
              const active = selectedEdition === edition;
              return (
                <button
                  key={edition}
                  type="button"
                  onClick={() => setSelectedEdition(edition)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? "bg-[#161513] text-[#FAF7F2]"
                      : "text-[#5A534A] hover:text-[#161513]"
                  }`}
                >
                  {edition === "All" ? "All Editions" : edition}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between text-xs text-[#5A534A]">
          <span className="font-mono tabular-nums">
            Showing {filteredPieces.length} of {COLLECTION_PIECES.length} pieces
          </span>
          {(selectedCategory !== "All" || selectedEdition !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedEdition("All");
              }}
              className="font-medium text-[#8F6B2D] underline underline-offset-4 hover:text-[#161513]"
            >
              Reset filters
            </button>
          )}
        </div>

        {filteredPieces.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPieces.map((piece) => (
              <article
                key={piece.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#161513]/12 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B58D46]"
              >
                <GarmentPlate piece={piece} className="aspect-[3/4] w-full" />
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#8F6B2D] uppercase">
                    <span>{piece.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{piece.edition}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#161513]">
                    {piece.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5A534A]">
                    {piece.description}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#161513]/10 pt-4">
                    <span className="font-mono text-xs text-[#5A534A]">
                      {piece.availability}
                    </span>
                    <button
                      type="button"
                      onClick={() => onInspectPiece(piece)}
                      className="whitespace-nowrap shrink-0 rounded border border-[#161513]/20 px-4 py-2 text-xs font-semibold tracking-wider text-[#161513] uppercase transition-colors hover:border-[#161513] hover:bg-[#161513] hover:text-[#FAF7F2]"
                    >
                      Inspect &amp; Order
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-lg border border-[#161513]/12 bg-white p-12 text-center">
            <h2 className="font-display text-3xl font-semibold text-[#161513]">
              No designs match that combination
            </h2>
            <p className="mt-2 text-sm text-[#5A534A]">
              Reset your filters or request a custom garment through our Bespoke
              Services desk.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedEdition("All");
                }}
                className="rounded border border-[#161513]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#161513]"
              >
                Show All Pieces
              </button>
              <button
                type="button"
                onClick={() => onNavigate("bespoke")}
                className="rounded bg-[#161513] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF7F2]"
              >
                Request Bespoke Piece
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
