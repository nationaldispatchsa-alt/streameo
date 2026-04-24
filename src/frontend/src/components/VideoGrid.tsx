import { Skeleton } from "@/components/ui/skeleton";
import type { Video } from "@/types/video";
import { Heart, Play } from "lucide-react";

function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

interface VideoGridProps {
  videos: Video[];
  isLoading?: boolean;
  emptyMessage?: string;
  emptySubtext?: string;
  ocidPrefix?: string;
}

export function VideoGrid({
  videos,
  isLoading,
  emptyMessage = "No videos yet",
  emptySubtext = "Videos will appear here.",
  ocidPrefix = "profile",
}: VideoGridProps) {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-3 gap-0.5"
        data-ocid={`${ocidPrefix}.loading_state`}
      >
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Skeleton
            key={i}
            className="aspect-[9/16] rounded-none first:rounded-tl-lg"
          />
        ))}
      </div>
    );
  }

  if (!videos.length) {
    return (
      <div
        className="flex flex-col items-center justify-center py-20 gap-3 text-center"
        data-ocid={`${ocidPrefix}.empty_state`}
      >
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
          <Play className="w-7 h-7 text-muted-foreground/40" />
        </div>
        <div>
          <p className="font-semibold text-foreground text-sm">
            {emptyMessage}
          </p>
          <p className="text-xs text-muted-foreground mt-1">{emptySubtext}</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-3 gap-0.5"
      data-ocid={`${ocidPrefix}.videos_grid`}
    >
      {videos.map((video, i) => (
        <div
          key={String(video.id)}
          className="relative aspect-[9/16] overflow-hidden bg-muted cursor-pointer group"
          data-ocid={`${ocidPrefix}.video.${i + 1}`}
        >
          <img
            src={video.thumbnailUrl}
            alt={video.caption}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 video-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1 text-[10px] font-bold text-foreground text-shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Heart className="w-3 h-3 fill-current" />
            {formatCount(video.likeCount)}
          </div>
          {/* Play indicator always */}
          <div className="absolute top-1.5 left-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <div className="bg-background/60 rounded-full p-0.5">
              <Play className="w-3 h-3 text-foreground fill-current" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
