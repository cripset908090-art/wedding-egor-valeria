import { useState, useEffect } from "react";
import { WEDDING } from "@/wedding-config";

function getTimeLeft(target: Date) {
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
}

interface CountdownProps {
  onRSVP: () => void;
}

export function Countdown({ onRSVP }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(WEDDING.weddingDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(WEDDING.weddingDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { value: timeLeft.days,    label: "Дні"  },
    { value: timeLeft.hours,   label: "Год"  },
    { value: timeLeft.minutes, label: "Хв"   },
    { value: timeLeft.seconds, label: "Сек"  },
  ];

  return (
    <section className="paper-texture py-16 px-4 text-center">
      <h2
        className="font-script mb-8 reveal"
        style={{
          fontSize: "clamp(2rem,6vw,2.8rem)",
          color: "hsl(var(--wedding-brown))",
        }}
      >
        Ми скажемо «Так» через&nbsp;…
      </h2>

      {/* Countdown */}
      <div className="flex items-start justify-center gap-2 mb-10 reveal reveal-delay-1">
        {units.map((u, i) => (
          <div key={i} className="flex items-start">
            <div className="text-center">
              <div
                className="countdown-number"
                style={{
                  fontSize: "clamp(2.8rem,8vw,4.5rem)",
                  color: "hsl(var(--wedding-brown))",
                  minWidth: "80px",
                }}
              >
                {String(u.value).padStart(2, "0")}
              </div>
              <div
                className="font-serif-elegant"
                style={{ fontSize: "0.7rem", color: "hsl(var(--wedding-medium))", letterSpacing: "0.06em" }}
              >
                {u.label}
              </div>
            </div>
            {i < units.length - 1 && (
              <span
                className="countdown-number mx-1"
                style={{
                  fontSize: "clamp(2.2rem,6vw,3.5rem)",
                  color: "hsl(var(--wedding-brown))",
                  lineHeight: 1.1,
                  marginTop: "4px",
                }}
              >
                :
              </span>
            )}
          </div>
        ))}
      </div>

      {/* RSVP prompt */}
      <p
        className="font-serif-elegant mb-6 reveal reveal-delay-2"
        style={{
          fontSize: "0.95rem",
          color: "hsl(var(--wedding-medium))",
          maxWidth: "380px",
          margin: "0 auto 1.5rem",
        }}
      >
        Будь ласка, підтвердьте свою присутність на нашому весіллі. Ми з нетерпінням чекаємо на вас!
      </p>

      <button
        onClick={onRSVP}
        className="font-serif-elegant font-medium transition-all hover:opacity-80 active:scale-95 reveal reveal-delay-3"
        style={{
          background: "hsl(var(--wedding-brown))",
          color: "hsl(var(--wedding-cream))",
          padding: "12px 36px",
          borderRadius: "100px",
          fontSize: "0.95rem",
          letterSpacing: "0.04em",
          border: "none",
          cursor: "pointer",
          boxShadow: "var(--shadow-elegant)",
        }}
      >
        Підтвердити присутність
      </button>
    </section>
  );
}
