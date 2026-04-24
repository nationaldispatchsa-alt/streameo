import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { StreameoPage } from "@/types/social";
import { CheckCircle, Flag } from "lucide-react";

export function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

interface PageCardProps {
  page: StreameoPage;
  index: number;
  onToggleFollow: (id: string) => void;
  onClick?: (id: string) => void;
}

export function PageCard({
  page,
  index,
  onToggleFollow,
  onClick,
}: PageCardProps) {
  return (
    <article
      className="bg-card border border-border/60 rounded-2xl overflow-hidden transition-smooth hover:border-accent/40"
      data-ocid={`pages.item.${index}`}
    >
      {/* Clickable cover area */}
      <button
        type="button"
        className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-t-2xl"
        onClick={() => onClick?.(page.id)}
        aria-label={`View ${page.name} page`}
      >
        <div className="relative h-28 overflow-hidden bg-muted rounded-t-2xl">
          {page.coverUrl ? (
            <img
              src={page.coverUrl}
              alt={page.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-accent/10 flex items-center justify-center">
              <Flag className="w-10 h-10 text-accent/40" />
            </div>
          )}
          <div className="absolute inset-0 video-gradient" />
        </div>
      </button>

      <div className="px-4 pb-4 pt-3">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-border shrink-0 -mt-8 relative z-10 bg-card shadow-md-dark pointer-events-none">
            {page.avatarUrl ? (
              <img
                src={page.avatarUrl}
                alt={page.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-accent/20 flex items-center justify-center">
                <Flag className="w-5 h-5 text-accent" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 mt-1">
            <div className="flex items-center gap-1.5">
              <h3 className="font-semibold text-foreground truncate text-sm leading-tight">
                {page.name}
              </h3>
              <CheckCircle className="w-3.5 h-3.5 text-accent shrink-0" />
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge
                variant="secondary"
                className="text-[10px] rounded-full px-2 py-0"
              >
                {page.category}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {formatCount(page.followerCount)} followers
              </span>
            </div>
          </div>

          <Button
            type="button"
            size="sm"
            onClick={() => onToggleFollow(page.id)}
            className={`rounded-full text-xs shrink-0 h-7 px-3 mt-1 transition-smooth ${
              page.isFollowing
                ? "bg-muted text-foreground hover:bg-destructive/20 hover:text-destructive"
                : "bg-accent text-accent-foreground hover:bg-accent/90"
            }`}
            data-ocid={`pages.follow_button.${index}`}
          >
            {page.isFollowing ? "Following" : "Follow"}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
          {page.description}
        </p>
      </div>
    </article>
  );
}
