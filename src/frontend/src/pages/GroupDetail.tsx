import { Layout } from "@/components/Layout";
import { PostComposer } from "@/components/PostComposer";
import { SocialPost } from "@/components/SocialPost";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { sampleGroups } from "@/mocks/backend";
import type { Group, SocialPost as SocialPostType } from "@/types/social";
import {
  ArrowLeft,
  Crown,
  Globe,
  Lock,
  Shield,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

interface GroupDetailProps {
  groupId?: string;
  onBack?: () => void;
}

const sampleMembers = [
  {
    id: "user-1",
    name: "Sarah Jones",
    avatar: "https://picsum.photos/seed/av2/60/60",
    role: "creator" as const,
  },
  {
    id: "user-2",
    name: "Liam Chen",
    avatar: "https://picsum.photos/seed/av3/60/60",
    role: "moderator" as const,
  },
  {
    id: "user-3",
    name: "Alex Rivera",
    avatar: "https://picsum.photos/seed/av4/60/60",
    role: "member" as const,
  },
  {
    id: "user-4",
    name: "Chloe B.",
    avatar: "https://picsum.photos/seed/av5/60/60",
    role: "member" as const,
  },
  {
    id: "user-5",
    name: "Jordan Blaze",
    avatar: "https://picsum.photos/seed/av6/60/60",
    role: "member" as const,
  },
];

function RoleBadge({ role }: { role: "creator" | "moderator" | "member" }) {
  if (role === "creator") {
    return (
      <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-yellow-500/15 text-yellow-400 border border-yellow-500/30">
        <Crown className="w-2.5 h-2.5" /> Creator
      </span>
    );
  }
  if (role === "moderator") {
    return (
      <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
        <Shield className="w-2.5 h-2.5" /> Mod
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
      <User className="w-2.5 h-2.5" /> Member
    </span>
  );
}

export default function GroupDetail({ groupId, onBack }: GroupDetailProps) {
  const { isAuthenticated } = useAuth();
  const group: Group | undefined =
    sampleGroups.find((g) => g.id === groupId) ?? sampleGroups[0];
  const [isMember, setIsMember] = useState(group?.isMember ?? false);
  const [memberCount, setMemberCount] = useState(group?.memberCount ?? 0n);
  const [posts, setPosts] = useState<SocialPostType[]>(group?.posts ?? []);

  if (!group) {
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
              Group
            </h1>
          </div>
        }
      >
        <div className="flex items-center justify-center h-48">
          <p className="text-muted-foreground text-sm">Group not found.</p>
        </div>
      </Layout>
    );
  }

  const toggleMember = () => {
    if (!isAuthenticated) {
      toast.error("Sign in to join groups");
      return;
    }
    setIsMember((prev) => {
      const next = !prev;
      setMemberCount((c) => (next ? c + 1n : c - 1n));
      toast.success(next ? `Joined "${group.name}"` : `Left "${group.name}"`);
      return next;
    });
  };

  const handlePost = async (
    content: string,
    imageUrl?: string,
    videoUrl?: string,
  ) => {
    const newPost: SocialPostType = {
      id: `p-${Date.now()}`,
      authorId: "me",
      authorName: "You",
      authorAvatar: "https://picsum.photos/seed/av1/60/60",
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
        data-ocid="group_detail.back_button"
      >
        <ArrowLeft className="w-5 h-5" />
      </Button>
      <h1 className="font-display font-semibold text-base text-foreground flex-1 truncate">
        {group.name}
      </h1>
      <Button
        size="sm"
        onClick={toggleMember}
        className={`rounded-full text-xs ${
          isMember
            ? "bg-muted text-foreground hover:bg-destructive/20 hover:text-destructive"
            : "bg-accent text-accent-foreground hover:bg-accent/90"
        }`}
        data-ocid="group_detail.join_button"
      >
        {isMember ? "Joined" : "Join"}
      </Button>
    </div>
  );

  return (
    <Layout header={header}>
      <div data-ocid="group_detail.page">
        {/* Cover + info */}
        <div className="relative">
          <div className="h-44 overflow-hidden bg-muted">
            {group.coverUrl ? (
              <img
                src={group.coverUrl}
                alt={group.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-accent/10 flex items-center justify-center">
                <Users className="w-12 h-12 text-accent/30" />
              </div>
            )}
            <div className="absolute inset-0 video-gradient" />
          </div>

          {/* Info card */}
          <div className="bg-card px-4 pt-3 pb-4 border-b border-border/40">
            <div className="flex items-end gap-3 -mt-8 mb-3">
              <div className="w-14 h-14 rounded-2xl border-2 border-border overflow-hidden bg-card shadow-lg-dark shrink-0">
                {group.avatarUrl ? (
                  <img
                    src={group.avatarUrl}
                    alt={group.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-accent/20 flex items-center justify-center">
                    <Users className="w-7 h-7 text-accent" />
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2 mb-2">
              <div className="flex-1 min-w-0">
                <h2 className="font-display font-bold text-lg text-foreground leading-tight">
                  {group.name}
                </h2>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <Badge
                    variant="secondary"
                    className="text-[10px] rounded-full"
                  >
                    {group.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Users className="w-3 h-3" /> {formatCount(memberCount)}{" "}
                    members
                  </span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    {group.privacy === "private" ? (
                      <>
                        <Lock className="w-3 h-3" /> Private
                      </>
                    ) : (
                      <>
                        <Globe className="w-3 h-3" /> Public
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>

            {group.description && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                {group.description}
              </p>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-4">
          <Tabs defaultValue="posts">
            <TabsList
              className="w-full mb-4 bg-muted rounded-xl"
              data-ocid="group_detail.tabs"
            >
              <TabsTrigger
                value="posts"
                className="flex-1 rounded-lg text-xs"
                data-ocid="group_detail.posts_tab"
              >
                Posts
              </TabsTrigger>
              <TabsTrigger
                value="members"
                className="flex-1 rounded-lg text-xs"
                data-ocid="group_detail.members_tab"
              >
                Members
              </TabsTrigger>
            </TabsList>

            <TabsContent value="posts" className="space-y-3 mt-0">
              {isMember && (
                <PostComposer
                  authorName="You"
                  authorAvatar="https://picsum.photos/seed/av1/60/60"
                  placeholder="Share something with the group..."
                  onPost={handlePost}
                  compact
                />
              )}
              {posts.length === 0 ? (
                <div
                  className="flex flex-col items-center justify-center py-12 gap-3 text-center"
                  data-ocid="group_detail.posts_empty_state"
                >
                  <p className="text-muted-foreground text-sm">
                    No posts yet. Be the first!
                  </p>
                </div>
              ) : (
                posts.map((post, i) => (
                  <SocialPost key={post.id} post={post} index={i + 1} />
                ))
              )}
            </TabsContent>

            <TabsContent value="members" className="mt-0">
              <div className="space-y-2" data-ocid="group_detail.members_list">
                {sampleMembers.map((member, i) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-3 p-3 bg-card border border-border/50 rounded-xl"
                    data-ocid={`group_detail.member.${i + 1}`}
                  >
                    <Avatar className="w-10 h-10 border border-border">
                      <AvatarImage src={member.avatar} alt={member.name} />
                      <AvatarFallback className="bg-muted text-xs font-bold">
                        {member.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">
                        {member.name}
                      </p>
                    </div>
                    <RoleBadge role={member.role} />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  );
}
