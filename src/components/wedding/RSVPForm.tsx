import { useState, forwardRef } from "react";
import type { Ref } from "react";
import { WEDDING } from "@/wedding-config";
import { CheckCircle } from "lucide-react";

const WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbyv-ere_Gpdok8Le3b_wojnFvfZiG_V3erucFLhLJckJL2M2K3aLyEQlqMHbJnncsCa/exec";

export const RSVPForm = forwardRef<HTMLElement>((_, ref) => {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState<"yes" | "no" | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !attending) return;
    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, attending }),
      });
      if (!response.ok) throw new Error("Request failed");
      setSubmitted(true);
    } catch {
      alert("Не вдалося відправити відповідь. Спробуйте ще раз.");
    }
  };

  return (
    <section
      ref={ref as Ref<HTMLElement>}
      className="py-16 px-4"
      style={{ background: "hsl(var(--wedding-dark))" }}
      id="rsvp"
    >
      <div className="max-w-md mx-auto">
        <h2
          className="font-script text-center mb-8 reveal"
          style={{ fontSize: "clamp(2.2rem,7vw,3rem)", color: "#f5ede4" }}
        >
          {WEDDING.rsvpTitle}
        </h2>

        {submitted ? (
          <div className="text-center py-8 reveal">
            <CheckCircle size={48} className="mx-auto mb-4" style={{ color: "#c4b0a0" }} />
            <p className="font-script" style={{ fontSize: "2rem", color: "#f5ede4" }}>
              Дякуємо!
            </p>
            <p className="font-serif-elegant mt-2" style={{ fontSize: "0.95rem", color: "#c4b0a0" }}>
              Ми отримали вашу відповідь і чекаємо на вас!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 reveal reveal-delay-1">
            {/* Name field */}
            <div>
              <input
                type="text"
                placeholder="Ваше ім'я та прізвище"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full font-serif-elegant transition-all"
                style={{
                  background: "transparent",
                  border: "1px solid #8a7060",
                  borderRadius: "4px",
                  padding: "12px 16px",
                  color: "#f5ede4",
                  fontSize: "0.95rem",
                  outline: "none",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#c4b0a0")}
                onBlur={(e) => (e.target.style.borderColor = "#8a7060")}
              />
            </div>

            {/* Attendance question */}
            <div>
              <p
                className="font-serif-elegant mb-3"
                style={{ fontSize: "0.9rem", color: "#c4b0a0" }}
              >
                Чи плануєте ви бути на весіллі?
              </p>
              <div className="space-y-2">
                {[
                  { value: "yes", label: "Так, із задоволенням!" },
                  { value: "no",  label: "На жаль, не зможу" },
                ].map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div
                      className="flex-shrink-0 rounded-sm transition-all"
                      style={{
                        width: "18px",
                        height: "18px",
                        border: "2px solid #8a7060",
                        background: attending === opt.value ? "#c4b0a0" : "transparent",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                      onClick={() => setAttending(opt.value as "yes" | "no")}
                    >
                      {attending === opt.value && (
                        <div style={{ width: "8px", height: "8px", background: "hsl(var(--wedding-dark))", borderRadius: "1px" }} />
                      )}
                    </div>
                    <span
                      className="font-serif-elegant"
                      style={{ fontSize: "0.9rem", color: "#c4b0a0" }}
                      onClick={() => setAttending(opt.value as "yes" | "no")}
                    >
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!name.trim() || !attending}
                className="font-serif-elegant font-medium transition-all hover:opacity-80 active:scale-95 disabled:opacity-40"
                style={{
                  background: "hsl(var(--wedding-cream))",
                  color: "hsl(var(--wedding-brown))",
                  padding: "12px 32px",
                  borderRadius: "100px",
                  fontSize: "0.95rem",
                  border: "none",
                  cursor: !name.trim() || !attending ? "not-allowed" : "pointer",
                }}
              >
                Відправити
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
});

RSVPForm.displayName = "RSVPForm";
