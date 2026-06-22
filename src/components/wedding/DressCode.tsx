import { WEDDING } from "@/wedding-config";

export function DressCode() {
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

        {/* Color swatches — circles only, no labels */}
        <div className="flex justify-center gap-4 reveal reveal-delay-2">
          {WEDDING.dresscodeColors.map((c) => (
            <div
              key={c.name}
              className="rounded-full"
              style={{
                width: "48px",
                height: "48px",
                background: c.color,
                boxShadow: "0 2px 12px rgba(0,0,0,0.4)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
