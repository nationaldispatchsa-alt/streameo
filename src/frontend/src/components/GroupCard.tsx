import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Group } from "@/types/social";
import { Globe, Lock, Users } from "lucide-react";

export function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

interface GroupCardProps {
  group: Group;
  index: number;
  onToggleMember: (id: string) => void;
  onClick?: (id: string) => void;
}

export function GroupCard({
  group,
  index,
  onToggleMember,
  onClick,
}: GroupCardProps) {
  return (
    <article
      className="bg-card border border-border/60 rounded-2xl overflow-hidden transition-smooth hover:border-accent/40"
      data-ocid={`groups.item.${index}`}
    >
      {/* Clickable cover + info area */}
      <button
        type="button"
        className="w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-t-2xl"
        onClick={() => onClick?.(group.id)}
        aria-label={`View ${group.name} group`}
      >
        {/* Cover image */}
        <div className="relative h-28 overflow-hidden bg-muted rounded-t-2xl">
          {group.coverUrl ? (
            <img
              src={group.coverUrl}
              alt={group.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-accent/10 flex items-center justify-center">
              <Users className="w-10 h-10 text-accent/40" />
            </div>
          )}
          <div className="absolute inset-0 video-gradient" />
          {/* Privacy badge */}
          <div className="absolute top-2 right-2">
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-background/70 text-foreground backdrop-blur-sm border border-border/40">
              {group.privacy === "private" ? (
                <>
                  <Lock className="w-2.5 h-2.5" /> Private
                </>
              ) : (
                <>
                  <Globe className="w-2.5 h-2.5" /> Public
                </>
              )}
            </span>
          </div>
        </div>
      </button>

      <div className="px-4 pb-4 pt-3">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-border shrink-0 -mt-8 relative z-10 bg-card shadow-md-dark pointer-events-none">
            {group.avatarUrl ? (
              <img
                src={group.avatarUrl}
                alt={group.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-accent/20 flex items-center justify-center">
                <Users className="w-5 h-5 text-accent" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 mt-1">
            <h3 className="font-semibold text-foreground truncate text-sm leading-tight">
              {group.name}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge
                variant="secondary"
                className="text-[10px] rounded-full px-2 py-0"
              >
                {group.category}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {formatCount(group.memberCount)} members
              </span>
            </div>
          </div>

          <Button
            type="button"
            size="sm"
            onClick={() => onToggleMember(group.id)}
            className={`rounded-full text-xs shrink-0 h-7 px-3 mt-1 transition-smooth ${
              group.isMember
                ? "bg-muted text-foreground hover:bg-destructive/20 hover:text-destructive"
                : "bg-accent text-accent-foreground hover:bg-accent/90"
            }`}
            data-ocid={`groups.join_button.${index}`}
          >
            {group.isMember ? "Joined" : "Join"}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
          {group.description}
        </p>
      </div>
    </article>
  );
}
