import { useState } from "react";
import { WEDDING } from "@/wedding-config";

interface EnvelopeCoverProps {
  onOpen: () => void;
}

export function EnvelopeCover({ onOpen }: EnvelopeCoverProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      onOpen();
    }, 1400);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-all duration-700 ${
        opening ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
      style={{
        background: "linear-gradient(160deg, #2c1008 0%, #3d1a0a 40%, #1e0905 100%)",
      }}
    >
      {/* Leather texture overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Envelope flap lines (decorative V shape at bottom of flap) */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: "50%" }}>
        <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="w-full h-full">
          <polygon
            points="0,0 100,0 50,50"
            fill="#1e0905"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Names */}
      <div className="relative z-10 text-center mb-8">
        <div
          className="font-script leading-tight"
          style={{
            fontSize: "clamp(3rem, 8vw, 5.5rem)",
            color: "#f5ede4",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
            letterSpacing: "0.02em",
          }}
        >
          {WEDDING.groomNameEn}
        </div>
        <div
          className="font-script"
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            color: "#d4c4b8",
            lineHeight: "1",
          }}
        >
          &amp;
        </div>
        <div
          className="font-script leading-tight"
          style={{
            fontSize: "clamp(3rem, 8vw, 5.5rem)",
            color: "#f5ede4",
            textShadow: "0 2px 20px rgba(0,0,0,0.3)",
            letterSpacing: "0.02em",
          }}
        >
          {WEDDING.brideNameEn}
        </div>
      </div>

      {/* Wax Seal Button */}
      <button
        onClick={handleOpen}
        className="relative z-10 seal-btn cursor-pointer select-none"
        style={{
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #e8e8e8, #b0a8a0 50%, #8a8280)",
          boxShadow:
            "0 4px 16px rgba(0,0,0,0.5), inset 0 1px 3px rgba(255,255,255,0.6), inset 0 -2px 6px rgba(0,0,0,0.3)",
          border: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
        }}
        aria-label="Відкрити запрошення"
      >
        <span
          className="font-serif-elegant text-center leading-tight"
          style={{
            fontSize: "13px",
            color: "#2c1008",
            fontStyle: "italic",
            fontWeight: "500",
            padding: "0 8px",
            lineHeight: "1.4",
          }}
        >
          відкрити
          <br />
          запрошення
        </span>
      </button>

      {/* Date */}
      <div
        className="relative z-10 mt-10 font-serif-elegant"
        style={{
          fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
          color: "#d4c4b8",
          fontStyle: "italic",
          letterSpacing: "0.08em",
        }}
      >
        {WEDDING.weddingDateDisplay}
      </div>
    </div>
  );
}
