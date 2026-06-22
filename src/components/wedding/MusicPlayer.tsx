import { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle } from "lucide-react";
import { WEDDING } from "@/wedding-config";

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoop, setIsLoop] = useState(false);

  useEffect(() => {
    const audio = new Audio(WEDDING.musicUrl);
    audioRef.current = audio;

    audio.addEventListener("timeupdate", () => setCurrentTime(audio.currentTime));
    audio.addEventListener("loadedmetadata", () => setDuration(audio.duration));
    audio.addEventListener("ended", () => setIsPlaying(false));

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = isLoop;
    }
  }, [isLoop]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const t = parseFloat(e.target.value);
    audio.currentTime = t;
    setCurrentTime(t);
  };

  const handleRestart = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setCurrentTime(0);
  };

  const handleSkipForward = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.min(audio.currentTime + 10, duration);
  };

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <section className="paper-texture py-12 px-4">
      <div className="max-w-lg mx-auto text-center">
        <h2
          className="font-script mb-1"
          style={{ fontSize: "clamp(2.2rem,6vw,3.2rem)", color: "hsl(var(--wedding-brown))" }}
        >
          Ми одружуємось!
        </h2>
        <p className="font-serif-elegant text-sm mb-6" style={{ color: "hsl(var(--wedding-medium))", letterSpacing: "0.04em" }}>
          Вмикайте музику для атмосфери
        </p>

        {/* Progress bar */}
        <div className="flex items-center gap-3 mb-5">
          <span className="text-xs font-serif-elegant" style={{ color: "hsl(var(--wedding-medium))", minWidth: "32px" }}>
            {fmt(currentTime)}
          </span>
          <div className="relative flex-1">
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1 rounded-full"
              style={{
                background: `linear-gradient(to right, hsl(var(--wedding-brown)) ${progress}%, hsl(var(--wedding-medium) / 0.25) ${progress}%)`,
                cursor: "pointer",
              }}
            />
          </div>
          <span className="text-xs font-serif-elegant" style={{ color: "hsl(var(--wedding-medium))", minWidth: "32px", textAlign: "right" }}>
            {fmt(duration)}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5">
          <button
            onClick={() => {}}
            className="opacity-50 hover:opacity-80 transition-opacity"
            style={{ color: "hsl(var(--wedding-brown))" }}
            title="Перемішати"
          >
            <Shuffle size={18} />
          </button>
          <button
            onClick={handleRestart}
            className="hover:opacity-70 transition-opacity"
            style={{ color: "hsl(var(--wedding-brown))" }}
            title="Попередній"
          >
            <SkipBack size={20} />
          </button>
          <button
            onClick={togglePlay}
            className="flex items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95"
            style={{
              width: "56px",
              height: "56px",
              background: "hsl(var(--wedding-brown))",
              color: "hsl(var(--wedding-cream))",
              boxShadow: "var(--shadow-elegant)",
            }}
            title={isPlaying ? "Пауза" : "Грати"}
          >
            {isPlaying ? <Pause size={22} /> : <Play size={22} className="ml-0.5" />}
          </button>
          <button
            onClick={handleSkipForward}
            className="hover:opacity-70 transition-opacity"
            style={{ color: "hsl(var(--wedding-brown))" }}
            title="Наступний"
          >
            <SkipForward size={20} />
          </button>
          <button
            onClick={() => setIsLoop((v) => !v)}
            className={`transition-opacity ${isLoop ? "opacity-100" : "opacity-40"}`}
            style={{ color: "hsl(var(--wedding-brown))" }}
            title="Повтор"
          >
            <Repeat size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
