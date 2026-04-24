import type { VoiceComment } from "@/hooks/use-voice-comments";
import { cn } from "@/lib/utils";
import { Pause, Play, Trash2, Volume2 } from "lucide-react";
import { useCallback, useRef, useState } from "react";

interface VoiceCommentCardProps {
  comment: VoiceComment;
  index: number;
  onDelete?: (id: string) => void;
}

function formatDuration(secs: number): string {
  const m = Math.floor(secs / 60)
    .toString()
    .padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 60000) return "just now";
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

function VoiceCommentCard({ comment, index, onDelete }: VoiceCommentCardProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const handlePlayPause = useCallback(() => {
    if (!comment.audioUrl) return;

    if (!audioRef.current) {
      audioRef.current = new Audio(comment.audioUrl);
      audioRef.current.ontimeupdate = () => {
        const audio = audioRef.current;
        if (audio?.duration) {
          setProgress(audio.currentTime / audio.duration);
        }
      };
      audioRef.current.onended = () => {
        setIsPlaying(false);
        setProgress(0);
      };
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => setIsPlaying(false));
      setIsPlaying(true);
    }
  }, [comment.audioUrl, isPlaying]);

  const initials = comment.creatorName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="flex items-center gap-3 py-2.5 px-3 rounded-xl bg-card/60 border border-border/50 hover:border-accent/30 transition-smooth group"
      data-ocid={`voice_comments.item.${index}`}
    >
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center flex-shrink-0">
        <span className="text-xs font-bold text-accent">{initials}</span>
      </div>

      {/* Info + progress */}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-xs font-semibold text-foreground truncate">
            {comment.creatorName}
          </span>
          <span className="text-[10px] text-muted-foreground flex-shrink-0">
            {timeAgo(comment.createdAt)}
          </span>
        </div>

        {/* Progress bar */}
        <div className="relative h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className={cn(
              "absolute left-0 top-0 h-full rounded-full transition-all",
              isPlaying ? "bg-accent" : "bg-muted-foreground/40",
            )}
            style={{ width: `${progress * 100}%` }}
          />
        </div>

        <span className="text-[10px] text-muted-foreground font-mono mt-0.5 block">
          {formatDuration(comment.duration)}
        </span>
      </div>

      {/* Play button */}
      <button
        type="button"
        onClick={handlePlayPause}
        aria-label={isPlaying ? "Pause voice comment" : "Play voice comment"}
        className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center transition-smooth flex-shrink-0",
          isPlaying
            ? "bg-accent text-accent-foreground"
            : "bg-muted text-foreground hover:bg-accent/20 hover:text-accent",
          !comment.audioUrl && "opacity-50 cursor-not-allowed",
        )}
        disabled={!comment.audioUrl}
        data-ocid={`voice_comments.play_button.${index}`}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4" fill="currentColor" />
        ) : (
          <Play className="w-4 h-4" fill="currentColor" />
        )}
      </button>

      {/* Delete (visible on hover, only for own comments) */}
      {(comment.creatorName === "You" || onDelete) && (
        <button
          type="button"
          onClick={() => onDelete?.(comment.id)}
          aria-label="Delete voice comment"
          className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-destructive transition-smooth opacity-0 group-hover:opacity-100 flex-shrink-0"
          data-ocid={`voice_comments.delete_button.${index}`}
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// List
// ---------------------------------------------------------------------------

interface VoiceCommentListProps {
  comments: VoiceComment[];
  onDelete?: (id: string) => void;
  className?: string;
}

export function VoiceCommentList({
  comments,
  onDelete,
  className,
}: VoiceCommentListProps) {
  if (comments.length === 0) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center py-8 gap-2",
          className,
        )}
        data-ocid="voice_comments.empty_state"
      >
        <Volume2 className="w-8 h-8 text-muted-foreground opacity-40" />
        <p className="text-sm text-muted-foreground">
          No voice comments yet. Be the first!
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn("flex flex-col gap-2", className)}
      data-ocid="voice_comments.list"
    >
      {comments.map((comment, i) => (
        <VoiceCommentCard
          key={comment.id}
          comment={comment}
          index={i + 1}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
