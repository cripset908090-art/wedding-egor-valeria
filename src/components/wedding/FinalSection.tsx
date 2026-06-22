import { WEDDING } from "@/wedding-config";

export function FinalSection() {
  return (
    <section className="relative min-h-[60vh] flex flex-col items-center justify-start overflow-hidden">
      {/* Header */}
      <div
        className="w-full text-center py-10 px-4 relative z-10"
        style={{ background: "hsl(var(--wedding-dark))" }}
      >
        <h2
          className="font-script"
          style={{ fontSize: "clamp(2.4rem,7vw,3.5rem)", color: "#f5ede4" }}
        >
          Святкуйте з Нами!
        </h2>
        <p
          className="font-display mt-2"
          style={{ fontSize: "clamp(0.8rem,2.5vw,1.1rem)", color: "#c4b0a0", letterSpacing: "0.2em" }}
        >
          {WEDDING.groomName.toUpperCase()} &amp; {WEDDING.brideName.toUpperCase()}
        </p>
      </div>

      {/* Full-width photo */}
      <div className="relative w-full flex-1" style={{ minHeight: "400px" }}>
        <img
          src={WEDDING.finalPhoto}
          alt="Наше весілля"
          className="w-full h-full object-cover"
          style={{ minHeight: "400px", objectPosition: "center 20%" }}
          loading="lazy"
        />
        {/* Gradient overlay top */}
        <div
          className="absolute inset-x-0 top-0 h-24 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, hsl(var(--wedding-dark)), transparent)",
          }}
        />
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <p
            className="font-display tracking-widest"
            style={{
              fontSize: "clamp(0.65rem,1.8vw,0.85rem)",
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.3em",
            }}
          >
            ЧЕКАЄМО НА ВАС
          </p>
        </div>
      </div>
    </section>
  );
}
