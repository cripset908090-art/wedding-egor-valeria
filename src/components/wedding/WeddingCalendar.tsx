import { Heart } from "lucide-react";
import { WEDDING } from "@/wedding-config";

const DAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Нд"];

// September 2026: Sept 1 = Tuesday (index 1 in Mon-first week)
function buildCalendar(year: number, month: number) {
  const firstDay = new Date(year, month - 1, 1).getDay(); // 0=Sun
  // Convert to Mon-first: 0(Sun)->6, 1(Mon)->0, ...
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

export function WeddingCalendar() {
  const cells = buildCalendar(2026, 9);
  const weddingDay = WEDDING.weddingDay;

  return (
    <section className="paper-texture py-14 px-4">
      <div
        className="max-w-md mx-auto reveal"
        style={{
          border: "2px solid hsl(var(--wedding-brown) / 0.3)",
          borderRadius: "2px",
          padding: "2rem 1.5rem",
        }}
      >
        {/* Month title */}
        <h2
          className="font-script text-center mb-6"
          style={{
            fontSize: "clamp(2.2rem,7vw,3rem)",
            color: "hsl(var(--wedding-brown))",
          }}
        >
          {WEDDING.weddingMonth}
        </h2>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-2">
          {DAYS.map((d) => (
            <div
              key={d}
              className="text-center font-serif-elegant font-medium"
              style={{ fontSize: "0.8rem", color: "hsl(var(--wedding-medium))", padding: "4px 0" }}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Days grid */}
        <div className="grid grid-cols-7">
          {cells.map((day, i) => (
            <div
              key={i}
              className="flex items-center justify-center"
              style={{ padding: "6px 0" }}
            >
              {day === weddingDay ? (
                <div className="relative flex items-center justify-center">
                  <Heart
                    size={36}
                    className="fill-current"
                    style={{ color: "hsl(var(--wedding-brown))" }}
                  />
                  <span
                    className="absolute font-serif-elegant font-semibold"
                    style={{ fontSize: "0.75rem", color: "#faf7f2", lineHeight: 1 }}
                  >
                    {day}
                  </span>
                </div>
              ) : day ? (
                <span
                  className="font-serif-elegant"
                  style={{ fontSize: "0.9rem", color: "hsl(var(--wedding-medium))" }}
                >
                  {day}
                </span>
              ) : null}
            </div>
          ))}
        </div>

        {/* Year */}
        <p
          className="text-center font-serif-elegant font-medium mt-4"
          style={{ fontSize: "1.1rem", color: "hsl(var(--wedding-brown))", letterSpacing: "0.1em" }}
        >
          {WEDDING.weddingYear}
        </p>
      </div>
    </section>
  );
}
