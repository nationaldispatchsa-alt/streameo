import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { SocialPost as SocialPostType } from "@/types/social";
import { Heart, MessageCircle, MoreHorizontal, Share2 } from "lucide-react";
import { useState } from "react";

function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

function timeAgo(ts: bigint): string {
  const diffMs = Date.now() - Number(ts / BigInt(1_000_000));
  const diffSecs = Math.floor(diffMs / 1000);
  if (diffSecs < 60) return "just now";
  const diffMins = Math.floor(diffSecs / 60);
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHrs = Math.floor(diffMins / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return `${Math.floor(diffHrs / 24)}d ago`;
}

interface SocialPostProps {
  post: SocialPostType;
  index: number;
  onLike?: (id: string) => void;
}

export function SocialPost({ post, index, onLike }: SocialPostProps) {
  const [liked, setLiked] = useState(post.isLiked ?? false);
  const [likeCount, setLikeCount] = useState(post.likeCount);

  const handleLike = () => {
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1n : prev + 1n));
    onLike?.(post.id);
  };

  return (
    <div
      className="bg-card border border-border/60 rounded-2xl overflow-hidden"
      data-ocid={`post.item.${index}`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-4 pb-3">
        <Avatar className="w-9 h-9 border border-border">
          <AvatarImage src={post.authorAvatar} alt={post.authorName} />
          <AvatarFallback className="bg-accent/20 text-accent text-xs font-bold">
            {post.authorName.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground text-sm truncate">
            {post.authorName}
          </p>
          <p className="text-xs text-muted-foreground">
            {timeAgo(post.createdAt)}
          </p>
        </div>
        <button
          type="button"
          className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-full hover:bg-muted"
          aria-label="More options"
        >
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      {post.content && (
        <p className="text-sm text-foreground px-4 pb-3 leading-relaxed">
          {post.content}
        </p>
      )}

      {/* Image */}
      {post.imageUrl && (
        <div className="relative overflow-hidden mx-0">
          <img
            src={post.imageUrl}
            alt=""
            className="w-full max-h-72 object-cover"
          />
        </div>
      )}

      {/* Video */}
      {post.videoUrl && !post.imageUrl && (
        <div className="relative overflow-hidden bg-background">
          <video
            src={post.videoUrl}
            className="w-full max-h-72 object-cover"
            controls
            preload="metadata"
          >
            <track kind="captions" />
          </video>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-1 px-3 py-3">
        <button
          type="button"
          onClick={handleLike}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-smooth ${
            liked
              ? "bg-accent/15 text-accent"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
          data-ocid={`post.like_button.${index}`}
        >
          <Heart className={`w-3.5 h-3.5 ${liked ? "fill-current" : ""}`} />
          {formatCount(likeCount)}
        </button>

        <button
          type="button"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
          data-ocid={`post.comment_button.${index}`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          {formatCount(post.commentCount)}
        </button>

        <button
          type="button"
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-smooth"
          data-ocid={`post.share_button.${index}`}
        >
          <Share2 className="w-3.5 h-3.5" />
          {formatCount(post.shareCount)}
        </button>
      </div>
    </div>
  );
}
