import { useState, useRef, useEffect } from "react";
import { EnvelopeCover } from "@/components/wedding/EnvelopeCover";
import { HeroPhoto } from "@/components/wedding/HeroPhoto";
import { MusicPlayer } from "@/components/wedding/MusicPlayer";
import { InvitationLetter } from "@/components/wedding/InvitationLetter";
import { WeddingCalendar } from "@/components/wedding/WeddingCalendar";
import { Location } from "@/components/wedding/Location";
import { Timeline } from "@/components/wedding/Timeline";
import { DressCode } from "@/components/wedding/DressCode";
import { Countdown } from "@/components/wedding/Countdown";
import { Wishes } from "@/components/wedding/Wishes";
import { RSVPForm } from "@/components/wedding/RSVPForm";
import { FinalSection } from "@/components/wedding/FinalSection";

const Index = () => {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);
  const rsvpRef = useRef<HTMLElement>(null);

  const handleEnvelopeOpen = () => {
    setEnvelopeOpened(true);
    setTimeout(() => {
      setContentVisible(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 200);
  };

  const scrollToRSVP = () => {
    rsvpRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Setup IntersectionObserver for reveal animations
  useEffect(() => {
    if (!contentVisible) return;
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [contentVisible]);

  return (
    <div style={{ minHeight: "100vh", background: "hsl(var(--wedding-cream))" }}>
      {/* Envelope cover — always mounted, hides when opened */}
      {!envelopeOpened && <EnvelopeCover onOpen={handleEnvelopeOpen} />}

      {/* Main content */}
      <div
        style={{
          opacity: contentVisible ? 1 : 0,
          transition: "opacity 0.8s ease",
          pointerEvents: contentVisible ? "auto" : "none",
        }}
      >
        <HeroPhoto />
        <MusicPlayer />
        <InvitationLetter />
        <WeddingCalendar />
        <Location />
        <Timeline />
        <DressCode />
        <Countdown onRSVP={scrollToRSVP} />
        <Wishes />
        <RSVPForm ref={rsvpRef} />
        <FinalSection />
      </div>
    </div>
  );
};

export default Index;
