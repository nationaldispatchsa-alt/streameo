import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface VoiceMessagePlayerProps {
  audioUrl: string;
  duration?: number;
  isMe?: boolean;
}

const BAR_COUNT = 28;

function generateBars(seed: string): number[] {
  const bars: number[] = [];
  for (let i = 0; i < BAR_COUNT; i++) {
    const code = seed.charCodeAt(i % seed.length) + i * 7;
    bars.push(0.2 + (((code * 13) % 100) / 100) * 0.8);
  }
  return bars;
}

// Pre-generate bar IDs to avoid index keys
const BAR_IDS = Array.from({ length: BAR_COUNT }, (_, i) => `bar-${i}`);

export function VoiceMessagePlayer({
  audioUrl,
  duration,
  isMe = false,
}: VoiceMessagePlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(duration ?? 0);
  const bars = useRef(generateBars(audioUrl)).current;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onDurationChange = () => setTotalDuration(audio.duration);
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      void audio.play();
      setIsPlaying(true);
    }
  };

  const progress = totalDuration > 0 ? currentTime / totalDuration : 0;
  const activeBars = Math.floor(progress * BAR_COUNT);

  const formatDur = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const activeColor = isMe ? "bg-accent-foreground/80" : "bg-accent";
  const inactiveColor = isMe ? "bg-accent-foreground/30" : "bg-accent/30";

  return (
    <div className="flex items-center gap-2.5 min-w-[180px] max-w-[240px]">
      <audio ref={audioRef} src={audioUrl} preload="metadata">
        <track kind="captions" />
      </audio>
      <button
        type="button"
        onClick={togglePlay}
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-smooth ${
          isMe
            ? "bg-accent-foreground/20 hover:bg-accent-foreground/30 text-accent-foreground"
            : "bg-accent/20 hover:bg-accent/30 text-accent"
        }`}
        aria-label={isPlaying ? "Pause voice message" : "Play voice message"}
      >
        {isPlaying ? (
          <Pause className="w-3.5 h-3.5" />
        ) : (
          <Play className="w-3.5 h-3.5 ml-0.5" />
        )}
      </button>

      {/* Waveform bars */}
      <div className="flex items-center gap-[2px] flex-1 h-8">
        {bars.map((height, i) => (
          <div
            key={BAR_IDS[i]}
            className={`rounded-full transition-colors duration-100 ${i < activeBars ? activeColor : inactiveColor}`}
            style={{ height: `${height * 100}%`, width: 3, minHeight: 3 }}
          />
        ))}
      </div>

      <span
        className={`text-[10px] font-mono shrink-0 ${isMe ? "text-accent-foreground/60" : "text-muted-foreground"}`}
      >
        {isPlaying ? formatDur(currentTime) : formatDur(totalDuration)}
      </span>
    </div>
  );
}
