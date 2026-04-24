import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { UserProfile } from "@/types/user";
import { CheckCircle, UserCheck, UserPlus } from "lucide-react";
import { useState } from "react";

interface ProfileHeaderProps {
  profile: UserProfile;
  isOwn: boolean;
  onEditProfile: () => void;
  onStatClick?: (stat: "videos" | "followers" | "following") => void;
}

function formatCount(n: bigint | number): string {
  const num = typeof n === "bigint" ? Number(n) : n;
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

export function ProfileHeader({
  profile,
  isOwn,
  onEditProfile,
  onStatClick,
}: ProfileHeaderProps) {
  const [isFollowing, setIsFollowing] = useState(profile.isFollowing ?? false);

  return (
    <div data-ocid="profile.header">
      {/* Cover photo */}
      <div className="relative h-44 overflow-hidden bg-muted">
        {profile.coverUrl ? (
          <img
            src={profile.coverUrl}
            alt="Cover banner"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full stream-gradient" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
      </div>

      {/* Avatar row */}
      <div className="px-4 -mt-12 flex items-end justify-between">
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-background overflow-hidden bg-card shadow-lg-dark">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt={profile.displayName}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-accent/20 flex items-center justify-center text-4xl">
                👤
              </div>
            )}
          </div>
          {profile.isVerified && (
            <div className="absolute -bottom-0.5 -right-0.5 bg-background rounded-full p-0.5">
              <CheckCircle className="w-5 h-5 text-accent" />
            </div>
          )}
        </div>

        <div className="mb-1">
          {isOwn ? (
            <Button
              variant="outline"
              size="sm"
              onClick={onEditProfile}
              className="rounded-full border-border/60 font-semibold text-foreground hover:bg-accent/10 hover:border-accent/50 transition-smooth"
              data-ocid="profile.edit_button"
            >
              Edit Profile
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={() => setIsFollowing((f) => !f)}
              className={
                isFollowing
                  ? "rounded-full bg-secondary text-secondary-foreground hover:bg-destructive/20 hover:text-destructive transition-smooth font-semibold"
                  : "rounded-full bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth font-semibold"
              }
              data-ocid="profile.follow_button"
            >
              {isFollowing ? (
                <>
                  <UserCheck className="w-4 h-4 mr-1" /> Following
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-1" /> Follow
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Display name + bio */}
      <div className="px-4 mt-3">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="font-display font-bold text-xl text-foreground leading-tight">
            {profile.displayName}
          </h2>
          {profile.isVerified && (
            <Badge
              variant="secondary"
              className="text-[10px] py-0 px-1.5 bg-accent/15 text-accent border-accent/30"
            >
              Verified
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">@{profile.username}</p>
        {profile.bio && (
          <p className="text-sm text-foreground mt-2 leading-relaxed max-w-sm">
            {profile.bio}
          </p>
        )}
      </div>

      {/* Stats row */}
      <div className="px-4 mt-4 flex items-center gap-0 border-b border-border/40 pb-3">
        <StatItem
          value={profile.videoCount}
          label="Videos"
          ocid="profile.stat_videos"
          onClick={() => onStatClick?.("videos")}
        />
        <div className="w-px h-8 bg-border/50 mx-4" />
        <StatItem
          value={profile.followerCount}
          label="Followers"
          ocid="profile.stat_followers"
          onClick={() => onStatClick?.("followers")}
        />
        <div className="w-px h-8 bg-border/50 mx-4" />
        <StatItem
          value={profile.followingCount}
          label="Following"
          ocid="profile.stat_following"
          onClick={() => onStatClick?.("following")}
        />
        <div className="w-px h-8 bg-border/50 mx-4" />
        <StatItem
          value={profile.likeCount}
          label="Likes"
          ocid="profile.stat_likes"
        />
      </div>
    </div>
  );
}

function StatItem({
  value,
  label,
  ocid,
  onClick,
}: {
  value: bigint;
  label: string;
  ocid: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      className="text-center transition-smooth hover:opacity-70 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
      onClick={onClick}
      data-ocid={ocid}
    >
      <p className="font-display font-bold text-foreground text-lg leading-tight">
        {formatCount(value)}
      </p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </button>
  );
}
