import { WEDDING } from "@/wedding-config";

export function HeroPhoto() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: "clamp(280px, 50vw, 480px)" }}>
      <img
        src={WEDDING.heroPhoto}
        alt={`${WEDDING.groomName} & ${WEDDING.brideName}`}
        className="w-full h-full object-cover"
        style={{ objectPosition: "center 40%" }}
        loading="lazy"
      />
      {/* Bottom fade into cream */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, hsl(var(--wedding-cream)))",
        }}
      />
    </section>
  );
}
