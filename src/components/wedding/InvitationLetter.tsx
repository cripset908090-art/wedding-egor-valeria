import { WEDDING } from "@/wedding-config";

export function InvitationLetter() {
  return (
    <section className="paper-texture py-16 px-4">
      <div className="max-w-sm mx-auto">
        {/* Open envelope card */}
        <div className="relative">
          {/* Envelope back */}
          <div
            className="rounded-lg overflow-hidden"
            style={{
              background: "hsl(var(--wedding-brown))",
              boxShadow: "var(--shadow-elegant)",
            }}
          >
            {/* Envelope flap (open) - triangles */}
            <div className="relative h-16" style={{ background: "hsl(var(--wedding-dark))" }}>
              {/* Left triangle */}
              <div
                className="absolute left-0 top-0 bottom-0"
                style={{
                  width: "50%",
                  background: "hsl(var(--wedding-brown))",
                  clipPath: "polygon(0 0, 100% 0, 0 100%)",
                  opacity: 0.8,
                }}
              />
              {/* Right triangle */}
              <div
                className="absolute right-0 top-0 bottom-0"
                style={{
                  width: "50%",
                  background: "hsl(var(--wedding-brown))",
                  clipPath: "polygon(0 0, 100% 0, 100% 100%)",
                  opacity: 0.8,
                }}
              />
              {/* Open flap (pointing up) */}
              <div
                className="absolute inset-x-0 bottom-0 h-12"
                style={{
                  background: "hsl(15 60% 18%)",
                  clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
                }}
              />
            </div>

            {/* Letter card (white) */}
            <div
              className="mx-4 mb-4 rounded-md px-6 py-8 text-center"
              style={{
                background: "#faf7f2",
                boxShadow: "0 -4px 12px rgba(0,0,0,0.15)",
              }}
            >
              <h2
                className="font-script mb-4"
                style={{
                  fontSize: "clamp(1.6rem,5vw,2.2rem)",
                  color: "hsl(var(--wedding-brown))",
                  lineHeight: 1.2,
                }}
              >
                {WEDDING.invitationTitle}
              </h2>
              <p
                className="font-serif-elegant mb-4 leading-relaxed"
                style={{ fontSize: "0.95rem", color: "hsl(var(--wedding-medium))" }}
              >
                {WEDDING.invitationText1}
              </p>
              <p
                className="font-serif-elegant leading-relaxed"
                style={{ fontSize: "0.95rem", color: "hsl(var(--wedding-medium))" }}
              >
                {WEDDING.invitationText2}
              </p>
            </div>

            {/* Bottom triangles of envelope */}
            <div className="relative h-12" style={{ background: "hsl(var(--wedding-brown))" }}>
              <div
                className="absolute inset-0"
                style={{
                  background: "hsl(var(--wedding-dark))",
                  clipPath: "polygon(0 0, 50% 100%, 100% 0)",
                  opacity: 0.5,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
