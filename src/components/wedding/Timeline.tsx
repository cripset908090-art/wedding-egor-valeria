import { WEDDING } from "@/wedding-config";

// Hand-drawn SVG icons for each timeline event
const icons = [
  // 0 — Welcome zone: champagne glass
  <svg key="glass" viewBox="0 0 60 80" width="60" height="80" fill="none" stroke="hsl(var(--wedding-brown))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10 Q15 30 22 45 Q28 55 30 55 Q32 55 38 45 Q45 30 40 10 Z" />
    <line x1="30" y1="55" x2="30" y2="68" />
    <line x1="20" y1="68" x2="40" y2="68" />
    <path d="M24 20 Q28 16 32 20" />
    <circle cx="36" cy="18" r="2" fill="hsl(var(--wedding-brown))" />
  </svg>,
  // 1 — Церемонія: rings
  <svg key="rings" viewBox="0 0 80 50" width="80" height="50" fill="none" stroke="hsl(var(--wedding-brown))" strokeWidth="1.5" strokeLinecap="round">
    <ellipse cx="28" cy="28" rx="18" ry="12" />
    <ellipse cx="48" cy="28" rx="18" ry="12" />
    <path d="M22 20 Q28 14 34 20" />
    <path d="M42 20 Q48 14 54 20" />
  </svg>,
  // 2 — Банкет: dinner plate
  <svg key="plate" viewBox="0 0 70 70" width="70" height="70" fill="none" stroke="hsl(var(--wedding-brown))" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="35" cy="35" r="28" />
    <circle cx="35" cy="35" r="20" />
    <path d="M28 30 Q35 20 42 30" />
    <path d="M30 22 L30 18" />
    <path d="M35 20 L35 16" />
    <path d="M40 22 L40 18" />
  </svg>,
  // 3 — Танець молодят: dancing couple
  <svg key="dance" viewBox="0 0 80 90" width="80" height="90" fill="none" stroke="hsl(var(--wedding-brown))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="28" cy="14" r="6" />
    <circle cx="52" cy="14" r="6" />
    <path d="M28 20 Q24 30 26 42 Q28 50 32 56" />
    <path d="M28 20 Q32 28 38 32 Q44 28 52 20" />
    <path d="M52 20 Q56 30 54 42 Q52 50 48 56" />
    <path d="M26 42 L20 58" />
    <path d="M32 56 L30 70" />
    <path d="M54 42 L60 58" />
    <path d="M48 56 L50 70" />
  </svg>,
  // 4 — Торт: cake
  <svg key="cake" viewBox="0 0 70 80" width="70" height="80" fill="none" stroke="hsl(var(--wedding-brown))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="12" y="35" width="46" height="30" rx="2" />
    <rect x="20" y="20" width="30" height="15" rx="2" />
    <path d="M12 50 Q20 45 28 50 Q36 55 44 50 Q52 45 58 50" />
    <line x1="35" y1="20" x2="35" y2="14" />
    <circle cx="35" cy="13" r="2" fill="hsl(var(--wedding-brown))" />
    <path d="M28 35 Q32 28 36 35" />
    <circle cx="22" cy="43" r="3" />
    <circle cx="35" cy="43" r="3" />
    <circle cx="48" cy="43" r="3" />
  </svg>,
  // 5 — Завершення вечора: moon & stars
  <svg key="moon" viewBox="0 0 70 70" width="70" height="70" fill="none" stroke="hsl(var(--wedding-brown))" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M38 15 Q22 20 22 35 Q22 50 38 55 Q24 55 18 45 Q12 35 18 25 Q24 15 38 15 Z" />
    <circle cx="50" cy="18" r="2" fill="hsl(var(--wedding-brown))" />
    <circle cx="58" cy="30" r="1.5" fill="hsl(var(--wedding-brown))" />
    <circle cx="46" cy="38" r="1.5" fill="hsl(var(--wedding-brown))" />
    <path d="M52 14 L52 10 M48 16 L45 13 M56 16 L59 13" />
  </svg>,
];

export function Timeline() {
  return (
    <section className="paper-texture py-16 px-4">
      <h2
        className="font-script text-center mb-12 reveal"
        style={{
          fontSize: "clamp(2.2rem,7vw,3rem)",
          color: "hsl(var(--wedding-brown))",
        }}
      >
        Таймінг
      </h2>

      <div className="max-w-lg mx-auto relative">
        {/* Central wavy line */}
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 pointer-events-none" style={{ width: "2px" }}>
          <svg className="w-full h-full" viewBox="0 0 20 900" preserveAspectRatio="none" fill="none">
            <path
              d="M10 0 C 20 100, 0 150, 10 200 C 20 250, 0 300, 10 350 C 20 400, 0 450, 10 500 C 20 550, 0 620, 10 680 C 20 740, 0 800, 10 860 C 20 890, 0 900, 10 900"
              stroke="hsl(var(--wedding-brown) / 0.4)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {WEDDING.timeline.map((item, index) => {
          const isRight = item.side === "right";
          return (
            <div
              key={index}
              className={`flex items-center mb-12 reveal reveal-delay-${Math.min(index + 1, 6)}`}
              style={{ flexDirection: isRight ? "row" : "row-reverse" }}
            >
              {/* Text side */}
              <div
                className="flex-1"
                style={{ textAlign: isRight ? "left" : "right", padding: isRight ? "0 2rem 0 0" : "0 0 0 2rem" }}
              >
                <div
                  className="font-script"
                  style={{
                    fontSize: "clamp(1.8rem,5vw,2.6rem)",
                    color: "hsl(var(--wedding-brown))",
                    fontStyle: "italic",
                    lineHeight: 1.1,
                  }}
                >
                  {item.time}
                </div>
                <p
                  className="font-serif-elegant mt-1"
                  style={{ fontSize: "0.95rem", color: "hsl(var(--wedding-medium))" }}
                >
                  {item.title}
                </p>
              </div>

              {/* Center dot */}
              <div
                className="flex-shrink-0 rounded-full z-10"
                style={{
                  width: "12px",
                  height: "12px",
                  background: index === 5 ? "hsl(var(--wedding-brown))" : "hsl(var(--wedding-cream))",
                  border: "2px solid hsl(var(--wedding-brown))",
                }}
              />

              {/* Icon side */}
              <div
                className="flex-1 flex"
                style={{ justifyContent: isRight ? "flex-start" : "flex-end", padding: isRight ? "0 0 0 2rem" : "0 2rem 0 0" }}
              >
                <div style={{ opacity: 0.8 }}>{icons[index]}</div>
              </div>
            </div>
          );
        })}

        {/* End diamond */}
        <div className="flex justify-center">
          <div
            style={{
              width: "16px",
              height: "16px",
              background: "hsl(var(--wedding-brown))",
              transform: "rotate(45deg)",
              borderRadius: "2px",
            }}
          />
        </div>
      </div>
    </section>
  );
}
