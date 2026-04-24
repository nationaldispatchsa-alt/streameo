import { useIntersection } from "@/hooks/use-intersection";
import type { AudioMeta, Video, VideoId } from "@/types/video";
import { useNavigate } from "@tanstack/react-router";
import { LayoutGrid, Maximize2, Music2, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { SiSpotify } from "react-icons/si";
import { ActionButtons } from "./ActionButtons";

// ---------------------------------------------------------------------------
// SoundBar — scrolling ticker + "Use this Sound" + optional Spotify
// ---------------------------------------------------------------------------

interface SoundBarProps {
  audioMeta: AudioMeta;
  videoIndex: number;
}

function SoundBar({ audioMeta, videoIndex }: SoundBarProps) {
  const navigate = useNavigate();
  const label = audioMeta.artistName
    ? `${audioMeta.soundName} — ${audioMeta.artistName}`
    : audioMeta.soundName;

  const handleUseSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const params = new URLSearchParams();
    params.set("soundName", audioMeta.soundName);
    if (audioMeta.audioUrl) params.set("audioUrl", audioMeta.audioUrl);
    navigate({ to: `/upload?${params.toString()}` });
  };

  return (
    <div
      className="flex items-center gap-2 px-3 py-1.5 mb-2 pointer-events-auto"
      data-ocid={`video.sound_bar.${videoIndex}`}
    >
      <Music2
        className="w-4 h-4 text-accent flex-shrink-0 animate-spin"
        style={{ animationDuration: "3s" }}
        aria-hidden="true"
      />
      <div className="flex-1 overflow-hidden min-w-0">
        <div className="sound-ticker inline-flex gap-12 whitespace-nowrap text-xs font-body text-foreground/90 text-shadow-sm">
          <span>{label}</span>
          <span aria-hidden="true">{label}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={handleUseSound}
        className="flex-shrink-0 sound-badge ml-1 transition-smooth hover:bg-accent/20 hover:border-accent/60 active:scale-95"
        aria-label={`Use sound: ${audioMeta.soundName}`}
        data-ocid={`video.use_sound_button.${videoIndex}`}
      >
        Use Sound
      </button>
      {audioMeta.spotifyUrl && (
        <a
          href={audioMeta.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 spotify-link ml-1"
          aria-label={`Listen to ${audioMeta.soundName} on Spotify`}
          data-ocid={`video.spotify_link.${videoIndex}`}
          onClick={(e) => e.stopPropagation()}
        >
          <SiSpotify className="w-3.5 h-3.5" />
          Spotify
        </a>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Grid mode toggle button
// ---------------------------------------------------------------------------

interface GridToggleProps {
  gridMode: 1 | 2 | 4;
  onToggle: (mode: 1 | 2 | 4) => void;
}

function GridToggle({ gridMode, onToggle }: GridToggleProps) {
  return (
    <div
      className="flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 pointer-events-auto"
      data-ocid="home.grid_toggle"
    >
      <button
        type="button"
        onClick={() => onToggle(1)}
        aria-label="Fullscreen mode"
        className={`flex items-center justify-center w-7 h-7 rounded-full transition-smooth ${
          gridMode === 1
            ? "bg-accent text-accent-foreground"
            : "text-foreground/60 hover:text-foreground"
        }`}
        data-ocid="home.grid_fullscreen_button"
      >
        <Maximize2 className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => onToggle(2)}
        aria-label="2-column grid"
        className={`flex items-center justify-center w-7 h-7 rounded-full transition-smooth ${
          gridMode === 2
            ? "bg-accent text-accent-foreground"
            : "text-foreground/60 hover:text-foreground"
        }`}
        data-ocid="home.grid_2col_button"
      >
        <LayoutGrid className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => onToggle(4)}
        aria-label="4-column grid"
        className={`flex items-center justify-center w-7 h-7 rounded-full transition-smooth text-[10px] font-bold ${
          gridMode === 4
            ? "bg-accent text-accent-foreground"
            : "text-foreground/60 hover:text-foreground"
        }`}
        data-ocid="home.grid_4col_button"
      >
        4
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Single fullscreen VideoCard
// ---------------------------------------------------------------------------

interface VideoCardProps {
  video: Video;
  index: number;
  isLiked: boolean;
  isSaved?: boolean;
  likeCount: bigint;
  onLike: (id: VideoId) => void;
  onSave?: (id: VideoId) => void;
  onVisible?: () => void;
  gridMode?: 1 | 2 | 4;
  onGridModeChange?: (mode: 1 | 2 | 4) => void;
}

export function VideoCard({
  video,
  index,
  isLiked,
  isSaved = false,
  likeCount,
  onLike,
  onSave,
  onVisible,
  gridMode = 1,
  onGridModeChange,
}: VideoCardProps) {
  const [containerRef, isVisible] = useIntersection<HTMLDivElement>(0.65);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [showPauseIcon, setShowPauseIcon] = useState(false);
  const [doubleTapTimer, setDoubleTapTimer] = useState<ReturnType<
    typeof setTimeout
  > | null>(null);
  const iconTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isVisible) {
      vid.play().catch(() => {
        /* autoplay blocked */
      });
      setIsPaused(false);
      onVisible?.();
    } else {
      vid.pause();
    }
  }, [isVisible, onVisible]);

  const showPlayIcon = useCallback(() => {
    setShowPauseIcon(true);
    if (iconTimer.current) clearTimeout(iconTimer.current);
    iconTimer.current = setTimeout(() => setShowPauseIcon(false), 900);
  }, []);

  const handleTap = useCallback(() => {
    if (doubleTapTimer) {
      clearTimeout(doubleTapTimer);
      setDoubleTapTimer(null);
      if (!isLiked) onLike(video.id);
      return;
    }
    const t = setTimeout(() => {
      const vid = videoRef.current;
      if (!vid) return;
      if (vid.paused) {
        vid.play().catch(() => {
          /* blocked */
        });
        setIsPaused(false);
      } else {
        vid.pause();
        setIsPaused(true);
      }
      showPlayIcon();
      setDoubleTapTimer(null);
    }, 220);
    setDoubleTapTimer(t);
  }, [doubleTapTimer, isLiked, onLike, video.id, showPlayIcon]);

  // Fullscreen snap card
  return (
    <div
      ref={containerRef}
      className="relative w-full h-dvh flex-shrink-0 snap-start overflow-hidden bg-background"
      data-ocid={`video.item.${index + 1}`}
    >
      <video
        ref={videoRef}
        src={video.videoUrl}
        poster={video.thumbnailUrl}
        className="absolute inset-0 w-full h-full object-cover"
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={`Video by ${video.creatorName}: ${video.caption}`}
        onClick={handleTap}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") handleTap();
        }}
        style={{ cursor: "pointer" }}
      />

      {/* Top gradient */}
      <div className="absolute top-0 left-0 right-0 h-28 video-gradient-top pointer-events-none" />

      {/* Grid toggle (only first card shows it) */}
      {index === 0 && onGridModeChange && (
        <div className="absolute top-16 right-3 z-20">
          <GridToggle gridMode={gridMode} onToggle={onGridModeChange} />
        </div>
      )}

      {/* Play/pause flash */}
      {showPauseIcon && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="flex items-center justify-center w-16 h-16 rounded-full bg-black/50 animate-[fade-in_0.15s_ease-out,fade-in_0.6s_ease-out_0.3s_reverse_forwards]">
            {isPaused ? (
              <Play className="w-8 h-8 text-foreground" fill="currentColor" />
            ) : (
              <Pause className="w-8 h-8 text-foreground" fill="currentColor" />
            )}
          </span>
        </div>
      )}

      {/* Right action buttons */}
      <div className="absolute right-3 bottom-36 z-10">
        <ActionButtons
          videoId={video.id}
          likeCount={likeCount}
          commentCount={video.commentCount}
          shareCount={video.shareCount}
          isLiked={isLiked}
          isSaved={isSaved}
          onLike={onLike}
          onSave={onSave}
          videoUrl={video.videoUrl}
          index={index + 1}
        />
      </div>

      {/* Bottom metadata overlay */}
      <div className="absolute bottom-0 left-0 right-14 z-10 pt-24 video-gradient">
        <div className="px-4 pb-2 pointer-events-none">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-9 h-9 rounded-full bg-accent/30 border-2 border-accent flex items-center justify-center flex-shrink-0">
              <span className="text-xs font-bold text-accent-foreground">
                {video.creatorName[0].toUpperCase()}
              </span>
            </div>
            <span className="font-display font-bold text-sm text-foreground text-shadow-sm">
              @{video.creatorName.toLowerCase().replace(/\s+/g, "_")}
            </span>
          </div>
          <p className="text-sm font-body text-foreground/90 text-shadow-sm leading-snug line-clamp-3 mb-2">
            {video.caption}
          </p>
        </div>
        {video.audioMeta && (
          <SoundBar audioMeta={video.audioMeta} videoIndex={index + 1} />
        )}
        <div className="h-6 pointer-events-none" />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// GridVideoCard — compact card for 2/4 grid mode
// ---------------------------------------------------------------------------

interface GridVideoCardProps {
  video: Video;
  index: number;
  isLiked: boolean;
  likeCount: bigint;
  onLike: (id: VideoId) => void;
  muted?: boolean;
}

export function GridVideoCard({
  video,
  index,
  isLiked,
  likeCount,
  onLike,
  muted = true,
}: GridVideoCardProps) {
  const [containerRef, isVisible] = useIntersection<HTMLDivElement>(0.5);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isVisible) {
      vid.play().catch(() => {
        /* blocked */
      });
    } else {
      vid.pause();
    }
  }, [isVisible]);

  const handleLike = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onLike(video.id);
    },
    [onLike, video.id],
  );

  return (
    <div
      ref={containerRef}
      className="relative rounded-xl overflow-hidden bg-background"
      style={{ aspectRatio: "9/16" }}
      data-ocid={`video.grid_item.${index + 1}`}
    >
      <video
        ref={videoRef}
        src={video.videoUrl}
        poster={video.thumbnailUrl}
        className="absolute inset-0 w-full h-full object-cover"
        loop
        muted={muted}
        playsInline
        preload="metadata"
      />
      {/* Bottom overlay */}
      <div className="absolute bottom-0 left-0 right-0 px-2 pb-2 pt-8 video-gradient">
        <p className="text-[10px] font-display font-bold text-foreground text-shadow-sm truncate">
          @{video.creatorName.toLowerCase().replace(/\s+/g, "_")}
        </p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-[10px] text-foreground/70 text-shadow-sm truncate flex-1 mr-2">
            {video.caption.slice(0, 40)}…
          </span>
          <button
            type="button"
            onClick={handleLike}
            aria-label={isLiked ? "Unlike" : "Like"}
            className="flex items-center gap-1"
            data-ocid={`video.grid_like.${index + 1}`}
          >
            <span
              className={`text-xs ${isLiked ? "text-accent" : "text-foreground/70"}`}
            >
              ♥{" "}
              {Number(likeCount) >= 1000
                ? `${(Number(likeCount) / 1000).toFixed(1)}K`
                : Number(likeCount)}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
