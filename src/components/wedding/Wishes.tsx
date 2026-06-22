import { Heart } from "lucide-react";
import { WEDDING } from "@/wedding-config";

export function Wishes() {
  return (
    <section className="paper-texture py-10 px-4">
      <div
        className="max-w-2xl mx-auto reveal"
        style={{
          border: "1px solid hsl(var(--wedding-brown) / 0.25)",
          borderRadius: "12px",
          padding: "2.5rem 2rem",
          textAlign: "center",
        }}
      >
        <h2
          className="font-script mb-4"
          style={{
            fontSize: "clamp(2rem,6vw,2.8rem)",
            color: "hsl(var(--wedding-brown))",
          }}
        >
          {WEDDING.wishesTitle}
        </h2>
        <p
          className="font-serif-elegant mb-5"
          style={{ fontSize: "0.95rem", color: "hsl(var(--wedding-medium))", maxWidth: "420px", margin: "0 auto 1.25rem" }}
        >
          {WEDDING.wishesText1}
        </p>
        <div className="flex justify-center mb-5">
          <Heart
            size={32}
            className="fill-current"
            style={{ color: "hsl(var(--wedding-brown))" }}
          />
        </div>
        <p
          className="font-serif-elegant"
          style={{ fontSize: "0.9rem", color: "hsl(var(--wedding-medium))", maxWidth: "500px", margin: "0 auto" }}
        >
          {WEDDING.wishesText2}
        </p>
      </div>
    </section>
  );
}
