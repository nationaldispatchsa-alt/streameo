import { Layout } from "@/components/Layout";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useVideoFeed } from "@/hooks/use-video-feed";
import { Flame, Hash, Music, Search, TrendingUp } from "lucide-react";
import { useState } from "react";

const TRENDING_TAGS = [
  "#dailyvlog",
  "#vibes",
  "#dance",
  "#streetlife",
  "#food",
  "#travel",
  "#music",
  "#challenge",
  "#fyp",
  "#trending",
];

const CATEGORIES = [
  { label: "Trending", icon: <TrendingUp className="w-4 h-4" /> },
  { label: "Viral", icon: <Flame className="w-4 h-4" /> },
  { label: "Music", icon: <Music className="w-4 h-4" /> },
  { label: "Tags", icon: <Hash className="w-4 h-4" /> },
];

function ExploreHeader() {
  return (
    <div className="h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3">
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search creators, sounds, tags…"
          className="pl-9 rounded-full bg-background/60 border-input text-sm"
          data-ocid="explore.search_input"
        />
      </div>
    </div>
  );
}

export default function Explore() {
  const { videos, isLoading } = useVideoFeed();
  const [activeCategory, setActiveCategory] = useState("Trending");

  return (
    <Layout header={<ExploreHeader />}>
      <div className="px-4 pt-4 pb-4" data-ocid="explore.page">
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none mb-4">
          {CATEGORIES.map((cat) => (
            <button
              type="button"
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap border transition-all duration-200 ${
                activeCategory === cat.label
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-card text-muted-foreground border-border hover:border-accent/50 hover:text-foreground"
              }`}
              data-ocid={`explore.category.${cat.label.toLowerCase()}`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* Trending tags */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Trending Tags
          </h2>
          <div className="flex flex-wrap gap-2">
            {TRENDING_TAGS.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="rounded-full cursor-pointer hover:bg-accent/20 hover:text-accent transition-all duration-200 text-xs"
                data-ocid={`explore.tag.${tag.slice(1)}`}
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>

        {/* Video grid */}
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {activeCategory} Videos
          </h2>

          {isLoading ? (
            <div
              className="grid grid-cols-2 gap-2"
              data-ocid="explore.loading_state"
            >
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Skeleton key={i} className="aspect-[9/16] rounded-xl" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2" data-ocid="explore.grid">
              {videos.map((video, i) => (
                <div
                  key={String(video.id)}
                  className="relative aspect-[9/16] rounded-xl overflow-hidden bg-card border border-border/60 cursor-pointer group"
                  data-ocid={`explore.item.${i + 1}`}
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={video.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 video-gradient" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <p className="text-xs text-foreground font-semibold line-clamp-2 text-shadow-sm">
                      {video.caption}
                    </p>
                    <p className="text-[10px] text-foreground/70 mt-0.5">
                      @{video.creatorName}
                    </p>
                  </div>
                  {/* Like count badge */}
                  <div className="absolute top-2 right-2 bg-background/60 backdrop-blur-sm rounded-full px-2 py-0.5 text-[10px] font-bold text-foreground">
                    ❤ {formatCount(video.likeCount)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}
