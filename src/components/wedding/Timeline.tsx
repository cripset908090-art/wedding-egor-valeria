import { WEDDING } from "@/wedding-config";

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
          <svg
            className="w-full h-full"
            viewBox="0 0 20 750"
            preserveAspectRatio="none"
            fill="none"
          >
            <path
              d="M10 0 C 20 100, 0 150, 10 200 C 20 250, 0 300, 10 350 C 20 400, 0 450, 10 500 C 20 550, 0 600, 10 650 C 20 700, 0 730, 10 750"
              stroke="hsl(var(--wedding-brown) / 0.4)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {WEDDING.timeline.map((item, index) => {
          return (
            <div
              key={index}
              className={`flex items-center mb-10 reveal reveal-delay-${index + 1}`}
            >
              {/* Text side */}
              <div className="flex-1" style={{ textAlign: "left", paddingLeft: "1.5rem" }}>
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
                  background: index === 4 ? "hsl(var(--wedding-brown))" : "hsl(var(--wedding-cream))",
                  border: "2px solid hsl(var(--wedding-brown))",
                }}
              />
            </div>
          );
        })}

        {/* End heart */}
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
