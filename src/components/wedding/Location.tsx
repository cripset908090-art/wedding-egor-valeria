import { MapPin } from "lucide-react";
import { WEDDING } from "@/wedding-config";

export function Location() {
  return (
    <section
      className="py-16 px-4 text-center"
      style={{ background: "hsl(var(--wedding-dark))" }}
    >
      <div className="max-w-md mx-auto reveal">
        <h2
          className="font-script mb-1"
          style={{
            fontSize: "clamp(2.2rem,7vw,3rem)",
            color: "#f5ede4",
          }}
        >
          Локація
        </h2>
        <p
          className="font-serif-elegant font-semibold mb-1"
          style={{ fontSize: "1.1rem", color: "#f5ede4", letterSpacing: "0.05em" }}
        >
          {WEDDING.venueName}
        </p>
        <p
          className="font-serif-elegant mb-6"
          style={{ fontSize: "0.9rem", color: "#c4b0a0" }}
        >
          {WEDDING.venueAddress}
        </p>

        {/* Venue photo */}
        <div
          className="mx-auto mb-6 overflow-hidden rounded-sm reveal reveal-delay-1"
          style={{
            maxWidth: "220px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
          }}
        >
          <img
            src={WEDDING.venuePhoto}
            alt={WEDDING.venueName}
            className="w-full h-40 object-cover"
            loading="lazy"
            crossOrigin="anonymous"
          />
        </div>

        {/* Map button */}
        <a
          href={WEDDING.venueMapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-serif-elegant font-medium transition-all hover:opacity-80"
          style={{
            border: "1px solid #c4b0a0",
            color: "#f5ede4",
            padding: "10px 28px",
            borderRadius: "100px",
            fontSize: "0.75rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            textDecoration: "none",
          }}
        >
          <MapPin size={14} />
          Подивитись на мапі
        </a>
      </div>
    </section>
  );
}
