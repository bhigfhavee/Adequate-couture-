import { useState } from "react";
import { CollectionPiece, PlateType } from "../data/atelierData";

interface GarmentPlateProps {
  piece: Pick<
    CollectionPiece,
    "title" | "imageUrl" | "plateType" | "tone" | "category"
  >;
  className?: string;
}

function ArchitecturalGarmentSvg({
  plateType,
  isLightBg,
}: {
  plateType: PlateType;
  isLightBg: boolean;
}) {
  const strokeMain = isLightBg ? "#161513" : "#B58D46";
  const strokeSub = isLightBg
    ? "rgba(22,21,19,0.34)"
    : "rgba(250,247,242,0.42)";
  const fillTint = isLightBg
    ? "rgba(181,141,70,0.10)"
    : "rgba(181,141,70,0.08)";

  if (plateType === "agbada") {
    return (
      <svg
        viewBox="0 0 260 280"
        className="w-48 h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line
          x1="130"
          y1="14"
          x2="130"
          y2="266"
          stroke={strokeSub}
          strokeDasharray="4 4"
        />
        <path
          d="M98 38 L130 50 L162 38 L228 66 L206 198 L170 206 L170 250 L90 250 L90 206 L54 198 L32 66 Z"
          fill={fillTint}
          stroke={strokeMain}
          strokeWidth="1.75"
        />
        <path
          d="M92 66 L92 250 M168 66 L168 250"
          stroke={strokeSub}
          strokeWidth="1.1"
        />
        <path
          d="M110 42 Q130 66 150 42"
          stroke={strokeMain}
          strokeWidth="1.75"
        />
        <path
          d="M113 62 L113 130 L130 146 L147 130 L147 62"
          stroke={strokeMain}
          strokeWidth="1.45"
          fill={fillTint}
        />
        <path
          d="M130 58 L130 138 M120 84 L140 84 M120 102 L140 102 M123 120 L137 120"
          stroke={strokeMain}
          strokeWidth="1.2"
        />
        <rect
          x="144"
          y="102"
          width="16"
          height="22"
          rx="2"
          stroke={strokeMain}
          strokeWidth="1.1"
        />
      </svg>
    );
  }

  if (plateType === "kaftan") {
    return (
      <svg
        viewBox="0 0 260 280"
        className="w-48 h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line
          x1="130"
          y1="16"
          x2="130"
          y2="264"
          stroke={strokeSub}
          strokeDasharray="4 4"
        />
        <path
          d="M104 34 L130 42 L156 34 L182 54 L210 142 L185 150 L168 92 L168 214 L92 214 L92 92 L75 150 L50 142 L78 54 Z"
          fill={fillTint}
          stroke={strokeMain}
          strokeWidth="1.75"
        />
        <path
          d="M112 37 L130 48 L148 37 L148 28 L112 28 Z"
          stroke={strokeMain}
          strokeWidth="1.4"
        />
        <path d="M130 48 L130 118" stroke={strokeMain} strokeWidth="2" />
        <circle cx="130" cy="64" r="2" fill={strokeMain} />
        <circle cx="130" cy="84" r="2" fill={strokeMain} />
        <circle cx="130" cy="104" r="2" fill={strokeMain} />
        <rect
          x="142"
          y="78"
          width="18"
          height="22"
          rx="1.5"
          stroke={strokeSub}
          strokeWidth="1.1"
        />
        <path
          d="M98 214 L98 258 L124 258 L130 225 L136 258 L162 258 L162 214"
          stroke={strokeSub}
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (plateType === "gown") {
    return (
      <svg
        viewBox="0 0 260 280"
        className="w-48 h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <line
          x1="130"
          y1="18"
          x2="130"
          y2="262"
          stroke={strokeSub}
          strokeDasharray="4 4"
        />
        <path
          d="M104 42 Q130 62 156 42 L162 84 L148 114 L186 246 Q130 258 74 246 L112 114 L98 84 Z"
          fill={fillTint}
          stroke={strokeMain}
          strokeWidth="1.75"
        />
        <path
          d="M104 42 L104 28 M156 42 L156 28"
          stroke={strokeMain}
          strokeWidth="1.5"
        />
        <path d="M112 114 L148 114" stroke={strokeMain} strokeWidth="1.5" />
        <path
          d="M118 64 L120 112 M142 64 L140 112"
          stroke={strokeSub}
          strokeWidth="1.1"
        />
        <path
          d="M120 120 Q112 185 95 245 M140 120 Q148 185 165 245"
          stroke={strokeSub}
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (plateType === "shirt") {
    return (
      <svg
        viewBox="0 0 260 280"
        className="w-48 h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M106 38 L130 48 L154 38 L184 56 L216 156 L192 164 L170 96 L168 232 Q130 242 92 232 L90 96 L68 164 L44 156 L76 56 Z"
          fill={fillTint}
          stroke={strokeMain}
          strokeWidth="1.75"
        />
        <path
          d="M110 38 L130 56 L150 38 L142 28 L118 28 Z"
          stroke={strokeMain}
          strokeWidth="1.4"
        />
        <path d="M130 56 L130 236" stroke={strokeMain} strokeWidth="1.4" />
        <circle cx="130" cy="76" r="2.2" fill={strokeMain} />
        <circle cx="130" cy="102" r="2.2" fill={strokeMain} />
        <circle cx="130" cy="128" r="2.2" fill={strokeMain} />
        <circle cx="130" cy="154" r="2.2" fill={strokeMain} />
        <path
          d="M140 82 L160 82 L160 105 L150 111 L140 105 Z"
          stroke={strokeSub}
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 280"
      className="w-48 h-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M104 38 L130 52 L156 38 L184 56 L204 112 L176 122 L168 96 L168 168 L92 168 L92 96 L84 122 L56 112 L76 56 Z"
        fill={fillTint}
        stroke={strokeMain}
        strokeWidth="1.75"
      />
      <path
        d="M112 38 L130 62 L148 38"
        stroke={strokeMain}
        strokeWidth="1.4"
      />
      <path d="M130 62 L130 168" stroke={strokeSub} strokeWidth="1.2" />
      <path
        d="M94 176 L166 176 L172 254 L140 254 L130 202 L120 254 L88 254 Z"
        fill={fillTint}
        stroke={strokeMain}
        strokeWidth="1.6"
      />
    </svg>
  );
}

const TONE_CLASSES: Record<CollectionPiece["tone"], string> = {
  obsidian: "bg-gradient-to-br from-[#1F1D1A] to-[#12110F] text-[#FAF7F2]",
  indigo: "bg-gradient-to-br from-[#1B273A] to-[#101723] text-[#FAF7F2]",
  bronze: "bg-gradient-to-br from-[#2D2419] to-[#17120C] text-[#FAF7F2]",
  linen: "bg-gradient-to-br from-[#EAE2D3] to-[#DDD2BF] text-[#161513]",
};

export function GarmentPlate({ piece, className = "" }: GarmentPlateProps) {
  const [imageError, setImageError] = useState(false);
  const isLightBg = piece.tone === "linen";

  if (piece.imageUrl && !imageError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#ECE5D8] ${className}`}
      >
        <img
          src={piece.imageUrl}
          alt={`${piece.title} — ${piece.category} by Adequate Couture`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden p-6 ${TONE_CLASSES[piece.tone]} ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(181,141,70,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(181,141,70,0.22) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="relative z-10 flex flex-col items-center">
        <ArchitecturalGarmentSvg
          plateType={piece.plateType}
          isLightBg={isLightBg}
        />
        <span
          className={`mt-2 font-mono text-[11px] uppercase tracking-[0.16em] ${
            isLightBg ? "text-[#5A534A]" : "text-[#CFC7BA]"
          }`}
        >
          Atelier Pattern Plate · {piece.category}
        </span>
      </div>
    </div>
  );
}
