import { Layout } from "@/components/Layout";
import { PostComposer } from "@/components/PostComposer";
import { SocialPost } from "@/components/SocialPost";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { samplePages } from "@/mocks/backend";
import type {
  SocialPost as SocialPostType,
  StreameoPage,
} from "@/types/social";
import { ArrowLeft, CheckCircle, Flag, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

interface PageDetailProps {
  pageId?: string;
  onBack?: () => void;
}

export default function PageDetail({ pageId, onBack }: PageDetailProps) {
  const { isAuthenticated } = useAuth();
  const page: StreameoPage | undefined =
    samplePages.find((p) => p.id === pageId) ?? samplePages[0];
  const [isFollowing, setIsFollowing] = useState(page?.isFollowing ?? false);
  const [followerCount, setFollowerCount] = useState(page?.followerCount ?? 0n);
  const [posts, setPosts] = useState<SocialPostType[]>(page?.posts ?? []);

  if (!page) {
    return (
      <Layout
        header={
          <div className="h-14 flex items-center px-4 bg-card border-b border-border/60">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="rounded-full mr-2"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="font-display font-bold text-xl text-foreground">
              Page
            </h1>
          </div>
        }
      >
        <div className="flex items-center justify-center h-48">
          <p className="text-muted-foreground text-sm">Page not found.</p>
        </div>
      </Layout>
    );
  }

  const toggleFollow = () => {
    if (!isAuthenticated) {
      toast.error("Sign in to follow pages");
      return;
    }
    setIsFollowing((prev) => {
      const next = !prev;
      setFollowerCount((c) => (next ? c + 1n : c - 1n));
      toast.success(
        next ? `Following "${page.name}"` : `Unfollowed "${page.name}"`,
      );
      return next;
    });
  };

  const isOwner = isAuthenticated;

  const handlePost = async (
    content: string,
    imageUrl?: string,
    videoUrl?: string,
  ) => {
    const newPost: SocialPostType = {
      id: `p-${Date.now()}`,
      authorId: "me",
      authorName: page.name,
      authorAvatar: page.avatarUrl,
      content,
      imageUrl,
      videoUrl,
      likeCount: 0n,
      commentCount: 0n,
      shareCount: 0n,
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const header = (
    <div className="h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3">
      <Button
        variant="ghost"
        size="icon"
        onClick={onBack}
        className="rounded-full text-foreground"
        data-ocid="page_detail.back_button"
      >
        <ArrowLeft className="w-5 h-5" />
      </Button>
      <h1 className="font-display font-semibold text-base text-foreground flex-1 truncate">
        {page.name}
      </h1>
      <Button
        size="sm"
        onClick={toggleFollow}
        className={`rounded-full text-xs ${
          isFollowing
            ? "bg-muted text-foreground hover:bg-destructive/20 hover:text-destructive"
            : "bg-accent text-accent-foreground hover:bg-accent/90"
        }`}
        data-ocid="page_detail.follow_button"
      >
        {isFollowing ? "Following" : "Follow"}
      </Button>
    </div>
  );

  return (
    <Layout header={header}>
      <div data-ocid="page_detail.page">
        {/* Cover */}
        <div className="relative">
          <div className="h-44 overflow-hidden bg-muted">
            {page.coverUrl ? (
              <img
                src={page.coverUrl}
                alt={page.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-accent/10 flex items-center justify-center">
                <Flag className="w-12 h-12 text-accent/30" />
              </div>
            )}
            <div className="absolute inset-0 video-gradient" />
          </div>

          {/* Info */}
          <div className="bg-card px-4 pt-3 pb-4 border-b border-border/40">
            <div className="flex items-end gap-3 -mt-8 mb-3">
              <div className="w-14 h-14 rounded-2xl border-2 border-border overflow-hidden bg-card shadow-lg-dark shrink-0">
                {page.avatarUrl ? (
                  <img
                    src={page.avatarUrl}
                    alt={page.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-accent/20 flex items-center justify-center">
                    <Flag className="w-7 h-7 text-accent" />
                  </div>
                )}
              </div>
            </div>

            <div className="mb-2">
              <div className="flex items-center gap-1.5 mb-1">
                <h2 className="font-display font-bold text-lg text-foreground leading-tight">
                  {page.name}
                </h2>
                <CheckCircle className="w-4 h-4 text-accent shrink-0" />
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="secondary" className="text-[10px] rounded-full">
                  {page.category}
                </Badge>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Users className="w-3 h-3" /> {formatCount(followerCount)}{" "}
                  followers
                </span>
              </div>
            </div>

            {page.description && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {page.description}
              </p>
            )}
          </div>
        </div>

        {/* Posts */}
        <div className="px-4 pt-4 pb-4 space-y-3">
          <h3 className="font-semibold text-foreground text-sm">Posts</h3>

          {isOwner && (
            <PostComposer
              authorName={page.name}
              authorAvatar={page.avatarUrl}
              placeholder="Share an update with your followers..."
              onPost={handlePost}
              compact
            />
          )}

          {posts.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 gap-3 text-center"
              data-ocid="page_detail.posts_empty_state"
            >
              <Flag className="w-12 h-12 text-muted-foreground/30" />
              <p className="text-muted-foreground text-sm">
                No posts yet on this page.
              </p>
            </div>
          ) : (
            posts.map((post, i) => (
              <SocialPost key={post.id} post={post} index={i + 1} />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
