import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { WEDDING } from "@/wedding-config";

export function DressCode() {
  const [current, setCurrent] = useState(0);
  const photos = WEDDING.dresscodePhotos;

  const prev = () => setCurrent((c) => (c - 1 + photos.length) % photos.length);
  const next = () => setCurrent((c) => (c + 1) % photos.length);

  return (
    <section className="py-16 px-4 text-center" style={{ background: "hsl(var(--wedding-dark))" }}>
      <div className="max-w-2xl mx-auto">
        <h2
          className="font-script mb-3 reveal"
          style={{ fontSize: "clamp(2.2rem,7vw,3rem)", color: "#f5ede4" }}
        >
          Дрес-код
        </h2>
        <p
          className="font-serif-elegant mb-8 reveal reveal-delay-1"
          style={{ fontSize: "0.9rem", color: "#c4b0a0", maxWidth: "480px", margin: "0 auto 2rem" }}
        >
          {WEDDING.dresscodeText}
        </p>

        {/* Color swatches */}
        <div className="flex justify-center gap-3 mb-8 reveal reveal-delay-2">
          {WEDDING.dresscodeColors.map((c) => (
            <div key={c.name} className="flex flex-col items-center gap-1">
              <div
                className="rounded-full"
                style={{ width: "36px", height: "36px", background: c.color, boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }}
              />
              <span className="font-serif-elegant" style={{ fontSize: "0.65rem", color: "#c4b0a0" }}>
                {c.name}
              </span>
            </div>
          ))}
        </div>

        {/* Photo carousel */}
        <div className="relative reveal reveal-delay-3">
          <div
            className="overflow-hidden rounded-sm mx-auto"
            style={{ maxWidth: "600px", position: "relative" }}
          >
            <div
              className="flex carousel-track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {photos.map((photo, i) => (
                <div key={i} className="flex-shrink-0 w-full">
                  <img
                    src={photo}
                    alt={`Дрес-код ${i + 1}`}
                    className="w-full object-cover"
                    style={{ height: "300px" }}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            {/* Nav buttons */}
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-opacity hover:opacity-80"
              style={{
                width: "36px",
                height: "36px",
                background: "hsl(var(--wedding-dark) / 0.8)",
                color: "#f5ede4",
              }}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full transition-opacity hover:opacity-80"
              style={{
                width: "36px",
                height: "36px",
                background: "hsl(var(--wedding-dark) / 0.8)",
                color: "#f5ede4",
              }}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="rounded-full transition-all"
                style={{
                  width: i === current ? "20px" : "8px",
                  height: "8px",
                  background: i === current ? "#f5ede4" : "#8a7060",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
