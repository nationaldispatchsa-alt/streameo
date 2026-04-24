import { VoiceCommentList } from "@/components/VoiceCommentList";
import { VoiceRecorder } from "@/components/VoiceRecorder";
import { useVoiceComments } from "@/hooks/use-voice-comments";
import { cn } from "@/lib/utils";
import type { VideoId } from "@/types/video";
import { Bookmark, Heart, MessageCircle, Share2 } from "lucide-react";
import { useCallback, useState } from "react";

interface ActionButtonsProps {
  videoId: VideoId;
  likeCount: bigint;
  commentCount: bigint;
  shareCount: bigint;
  isLiked: boolean;
  isSaved?: boolean;
  onLike: (id: VideoId) => void;
  onSave?: (id: VideoId) => void;
  videoUrl?: string;
  index: number;
}

function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

export function ActionButtons({
  videoId,
  likeCount,
  commentCount,
  shareCount,
  isLiked,
  isSaved = false,
  onLike,
  onSave,
  videoUrl,
  index,
}: ActionButtonsProps) {
  const [likeAnimating, setLikeAnimating] = useState(false);
  const [showVoicePanel, setShowVoicePanel] = useState(false);

  const {
    comments,
    recordingState,
    recordingSeconds,
    waveformData,
    startRecording,
    stopRecording,
    cancelRecording,
    deleteComment,
  } = useVoiceComments(videoId);

  const handleLike = useCallback(() => {
    onLike(videoId);
    setLikeAnimating(true);
    setTimeout(() => setLikeAnimating(false), 400);
  }, [onLike, videoId]);

  const handleSave = useCallback(() => {
    if (onSave) {
      onSave(videoId);
    } else if (videoUrl) {
      // Trigger browser download
      const a = document.createElement("a");
      a.href = videoUrl;
      a.download = `streameo-video-${String(videoId)}.mp4`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  }, [onSave, videoId, videoUrl]);

  const handleShare = useCallback(() => {
    if (navigator.share) {
      navigator
        .share({
          title: "Check this out on Streameo",
          url: window.location.href,
        })
        .catch(() => {
          /* cancelled */
        });
    } else {
      navigator.clipboard.writeText(window.location.href).catch(() => {
        /* blocked */
      });
    }
  }, []);

  const handleVoiceMicToggle = useCallback(() => {
    if (!showVoicePanel) {
      setShowVoicePanel(true);
    }
  }, [showVoicePanel]);

  return (
    <>
      {/* Voice panel overlay — positioned above action buttons */}
      {showVoicePanel && (
        <div
          className="absolute right-0 bottom-full mb-2 w-72"
          style={{ zIndex: 20 }}
          data-ocid={`video.voice_panel.${index}`}
        >
          <div className="bg-card/95 backdrop-blur-md border border-border rounded-2xl overflow-hidden shadow-lg-dark">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
              <span className="text-sm font-display font-bold text-foreground">
                Voice Comments
              </span>
              <button
                type="button"
                onClick={() => {
                  cancelRecording();
                  setShowVoicePanel(false);
                }}
                aria-label="Close voice panel"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-muted text-muted-foreground hover:text-foreground text-xs transition-smooth"
                data-ocid={`video.voice_panel_close.${index}`}
              >
                ✕
              </button>
            </div>

            {/* Recorder */}
            <div className="px-3 pt-3 pb-1">
              <VoiceRecorder
                recordingState={recordingState}
                recordingSeconds={recordingSeconds}
                waveformData={waveformData}
                onStart={startRecording}
                onStop={stopRecording}
                onCancel={cancelRecording}
                variant="expanded"
                className="border-0 bg-transparent p-0"
                ocidPrefix={`video.voice.${index}`}
              />
            </div>

            {/* Comments list */}
            <div className="px-3 pb-3 max-h-52 overflow-y-auto">
              <VoiceCommentList comments={comments} onDelete={deleteComment} />
            </div>
          </div>
        </div>
      )}

      <div
        className="flex flex-col items-center gap-1 relative"
        data-ocid={`video.actions.${index}`}
      >
        {/* Like */}
        <button
          type="button"
          onClick={handleLike}
          aria-label={isLiked ? "Unlike" : "Like"}
          className="flex flex-col items-center gap-1 group"
          data-ocid={`video.like_button.${index}`}
        >
          <span
            className={cn(
              "flex items-center justify-center w-11 h-11 rounded-full transition-smooth",
              isLiked
                ? "bg-accent/20 text-accent"
                : "bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent",
              likeAnimating && "like-pulse",
            )}
          >
            <Heart
              className="w-6 h-6"
              fill={isLiked ? "currentColor" : "none"}
              strokeWidth={isLiked ? 0 : 2}
            />
          </span>
          <span className="text-xs font-body font-semibold text-foreground text-shadow-sm">
            {formatCount(likeCount)}
          </span>
        </button>

        {/* Comment */}
        <button
          type="button"
          onClick={() => setShowVoicePanel((prev) => !prev)}
          aria-label="Comments"
          className="flex flex-col items-center gap-1 group mt-1"
          data-ocid={`video.comment_button.${index}`}
        >
          <span className="flex items-center justify-center w-11 h-11 rounded-full bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent transition-smooth">
            <MessageCircle className="w-6 h-6" />
          </span>
          <span className="text-xs font-body font-semibold text-foreground text-shadow-sm">
            {formatCount(commentCount)}
          </span>
        </button>

        {/* Share */}
        <button
          type="button"
          onClick={handleShare}
          aria-label="Share"
          className="flex flex-col items-center gap-1 group mt-1"
          data-ocid={`video.share_button.${index}`}
        >
          <span className="flex items-center justify-center w-11 h-11 rounded-full bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent transition-smooth">
            <Share2 className="w-6 h-6" />
          </span>
          <span className="text-xs font-body font-semibold text-foreground text-shadow-sm">
            {formatCount(shareCount)}
          </span>
        </button>

        {/* Save/Download */}
        <button
          type="button"
          onClick={handleSave}
          aria-label={isSaved ? "Saved" : "Save video"}
          className="flex flex-col items-center gap-1 group mt-1"
          data-ocid={`video.save_button.${index}`}
        >
          <span
            className={cn(
              "flex items-center justify-center w-11 h-11 rounded-full transition-smooth",
              isSaved
                ? "bg-accent/20 text-accent"
                : "bg-black/30 text-foreground hover:bg-accent/10 hover:text-accent",
            )}
          >
            <Bookmark
              className="w-6 h-6"
              fill={isSaved ? "currentColor" : "none"}
              strokeWidth={isSaved ? 0 : 2}
            />
          </span>
          <span className="text-xs font-body font-semibold text-foreground text-shadow-sm">
            Save
          </span>
        </button>

        {/* Voice Comment Mic */}
        <VoiceRecorder
          recordingState={recordingState}
          recordingSeconds={recordingSeconds}
          waveformData={waveformData}
          onStart={() => {
            handleVoiceMicToggle();
            startRecording();
          }}
          onStop={stopRecording}
          onCancel={() => {
            cancelRecording();
            setShowVoicePanel(false);
          }}
          variant="compact"
          className="mt-1"
          ocidPrefix={`video.voice.${index}`}
        />
      </div>
    </>
  );
}
