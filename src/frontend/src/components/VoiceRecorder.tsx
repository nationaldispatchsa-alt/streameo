import { cn } from "@/lib/utils";
import { Mic, MicOff, Square, X } from "lucide-react";
import { useCallback } from "react";

// Stable bar IDs for waveform (32 bars — no index key)
const WAVEFORM_BAR_IDS = Array.from({ length: 32 }, (_, i) => `wfbar-${i}`);

interface VoiceRecorderProps {
  recordingState: "idle" | "recording" | "processing";
  recordingSeconds: number;
  waveformData: number[];
  onStart: () => void;
  onStop: () => void;
  onCancel: () => void;
  /** compact = just the mic button; expanded = full recorder UI */
  variant?: "compact" | "expanded";
  className?: string;
  /** data-ocid prefix */
  ocidPrefix?: string;
}

function formatDuration(secs: number): string {
  const m = Math.floor(secs / 60)
    .toString()
    .padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export function VoiceRecorder({
  recordingState,
  recordingSeconds,
  waveformData,
  onStart,
  onStop,
  onCancel,
  variant = "expanded",
  className,
  ocidPrefix = "voice",
}: VoiceRecorderProps) {
  const isRecording = recordingState === "recording";
  const isProcessing = recordingState === "processing";
  const isIdle = recordingState === "idle";

  const handleMicClick = useCallback(() => {
    if (isIdle) onStart();
    else if (isRecording) onStop();
  }, [isIdle, isRecording, onStart, onStop]);

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={handleMicClick}
        aria-label={isRecording ? "Stop voice comment" : "Record voice comment"}
        disabled={isProcessing}
        className={cn("flex flex-col items-center gap-1 group mt-1", className)}
        data-ocid={`${ocidPrefix}.mic_button`}
      >
        <span
          className={cn(
            "flex items-center justify-center w-11 h-11 rounded-full transition-smooth",
            isRecording
              ? "bg-destructive/20 text-destructive animate-pulse"
              : "bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent",
          )}
        >
          {isRecording ? (
            <Square className="w-5 h-5" fill="currentColor" />
          ) : (
            <Mic className="w-6 h-6" />
          )}
        </span>
        <span className="text-xs font-body font-semibold text-foreground text-shadow-sm">
          {isRecording ? formatDuration(recordingSeconds) : "Voice"}
        </span>
      </button>
    );
  }

  return (
    <div
      className={cn(
        "flex flex-col gap-3 bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-4",
        className,
      )}
      data-ocid={`${ocidPrefix}.recorder`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-display font-semibold text-foreground">
          {isRecording
            ? "Recording…"
            : isProcessing
              ? "Processing…"
              : "Voice Comment"}
        </span>
        {(isRecording || isIdle) && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel recording"
            className="w-7 h-7 flex items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground transition-smooth"
            data-ocid={`${ocidPrefix}.cancel_button`}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Waveform */}
      <div
        className="flex items-center gap-[2px] h-10 px-1"
        aria-hidden="true"
        data-ocid={`${ocidPrefix}.waveform`}
      >
        {waveformData.map((h, i) => (
          <div
            key={WAVEFORM_BAR_IDS[i]}
            className={cn(
              "flex-1 rounded-full transition-all",
              isRecording ? "bg-destructive" : "bg-accent/50",
            )}
            style={{
              height: `${h}px`,
              minWidth: "2px",
              transition: isRecording ? "height 0.1s ease" : "none",
            }}
          />
        ))}
      </div>

      {/* Timer */}
      {isRecording && (
        <div className="text-center">
          <span className="font-mono text-lg font-bold text-destructive tabular-nums">
            {formatDuration(recordingSeconds)}
          </span>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        {isRecording && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Discard recording"
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm font-semibold hover:text-foreground transition-smooth"
            data-ocid={`${ocidPrefix}.discard_button`}
          >
            <MicOff className="w-4 h-4" />
            Discard
          </button>
        )}

        <button
          type="button"
          onClick={handleMicClick}
          disabled={isProcessing}
          aria-label={isRecording ? "Stop and submit" : "Start recording"}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition-smooth",
            isRecording
              ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
              : "bg-accent text-accent-foreground hover:bg-accent/90",
            isProcessing && "opacity-60 cursor-not-allowed",
          )}
          data-ocid={`${ocidPrefix}.record_button`}
        >
          {isRecording ? (
            <>
              <Square className="w-4 h-4" fill="currentColor" />
              Submit
            </>
          ) : isProcessing ? (
            <>
              <span className="w-4 h-4 border-2 border-accent-foreground/40 border-t-accent-foreground rounded-full animate-spin" />
              Processing
            </>
          ) : (
            <>
              <Mic className="w-4 h-4" />
              Record
            </>
          )}
        </button>
      </div>
    </div>
  );
}
