import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { buildWhatsAppUrl, CollectionPiece } from "../data/atelierData";
import { GarmentPlate } from "./GarmentPlate";

interface PieceModalProps {
  piece: CollectionPiece | null;
  onClose: () => void;
  onBookBespoke: (piece: CollectionPiece) => void;
}

const SIZE_OPTIONS = [
  "Made-to-Measure",
  "S",
  "M",
  "L",
  "XL",
  "XXL",
] as const;

export function PieceModal({
  piece,
  onClose,
  onBookBespoke,
}: PieceModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>("Made-to-Measure");

  useEffect(() => {
    if (!piece) return;
    setSelectedSize(
      piece.edition === "Ready-to-Wear" ? "L" : "Made-to-Measure"
    );
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [piece, onClose]);

  if (!piece) return null;

  const waMessage = `Hello Adequate Couture, I am interested in "${piece.title}" (${piece.category} — ${piece.edition}). Preferred fit/size: ${selectedSize}. Please share pricing and next steps.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#161513]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="piece-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-lg border border-[#B58D46]/35 bg-[#FAF7F2] text-[#161513] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close garment details"
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#161513] border border-[#161513]/15 transition-colors hover:bg-[#161513] hover:text-[#FAF7F2]"
        >
          <X className="h-4 w-4" />
        </button>

        <GarmentPlate
          piece={piece}
          className="min-h-[300px] md:min-h-[460px] w-full"
        />

        <div className="flex flex-col justify-between p-7 sm:p-8">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#8F6B2D]">
              <span>{piece.category}</span>
              <span aria-hidden="true">·</span>
              <span>{piece.edition}</span>
            </div>

            <h3
              id="piece-modal-title"
              className="mt-2 font-display text-3xl font-semibold leading-tight text-[#161513]"
            >
              {piece.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#5A534A]">
              {piece.description}
            </p>

            <div className="mt-5 space-y-2 border-y border-[#161513]/10 py-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#5A534A]">Fabric &amp; Craft</span>
                <span className="text-right font-medium text-[#161513]">
                  {piece.fabric}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#5A534A]">Turnaround</span>
                <span className="font-mono text-xs tabular-nums text-[#161513]">
                  {piece.turnaround}
                </span>
              </div>
            </div>

            <div className="mt-5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#5A534A]">
                Select Size / Fit Preference
              </div>
              <div
                className="mt-2.5 flex flex-wrap gap-2"
                role="group"
                aria-label="Select garment size"
              >
                {SIZE_OPTIONS.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`whitespace-nowrap shrink-0 rounded border px-3 py-1.5 font-mono text-xs transition-colors ${
                        active
                          ? "border-[#161513] bg-[#161513] text-[#FAF7F2]"
                          : "border-[#161513]/20 bg-white text-[#161513] hover:border-[#161513]"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-2.5">
            <a
              href={buildWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 w-full items-center justify-center rounded bg-[#1F7A4D] px-5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#18633E]"
            >
              Order / Enquire on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => onBookBespoke(piece)}
              className="flex h-11 w-full items-center justify-center rounded border border-[#161513]/25 px-5 text-xs font-semibold tracking-wider text-[#161513] uppercase transition-colors hover:border-[#161513] hover:bg-[#161513]/5"
            >
              Commission Custom Fit Instead
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
