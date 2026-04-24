import { AuthModal } from "@/components/AuthModal";
import { EditProfileModal } from "@/components/EditProfileModal";
import { Layout } from "@/components/Layout";
import { ProfileHeader } from "@/components/ProfileHeader";
import { VideoGrid } from "@/components/VideoGrid";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";
import { useVideoFeed } from "@/hooks/use-video-feed";
import { sampleGroups, samplePages } from "@/mocks/backend";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  Bookmark,
  FileText,
  Grid3X3,
  LogIn,
  Settings,
  Users,
} from "lucide-react";
import { useState } from "react";

function ProfilePageHeader({ onSettings }: { onSettings: () => void }) {
  return (
    <div className="h-14 flex items-center px-4 bg-card border-b border-border/60">
      <h1 className="font-display font-bold text-xl text-foreground flex-1">
        Profile
      </h1>
      <Button
        variant="ghost"
        size="icon"
        className="rounded-full text-muted-foreground hover:text-foreground transition-smooth"
        aria-label="Settings"
        onClick={onSettings}
        data-ocid="profile.settings_button"
      >
        <Settings className="w-5 h-5" />
      </Button>
    </div>
  );
}

export default function Profile() {
  const navigate = useNavigate();
  const params = useParams({ strict: false }) as { userId?: string };
  const userId = params.userId;

  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const {
    profile,
    isLoading,
    isEditing,
    isSaving,
    updateProfile,
    setIsEditing,
  } = useProfile(userId);
  const { videos, isLoading: videosLoading } = useVideoFeed();
  const [showAuthModal, setShowAuthModal] = useState(false);

  const isOwn = !userId || userId === "me";

  if (!authLoading && !isAuthenticated) {
    return (
      <Layout
        header={
          <ProfilePageHeader onSettings={() => navigate({ to: "/settings" })} />
        }
      >
        <div
          className="flex flex-col items-center justify-center py-24 gap-5 text-center px-8"
          data-ocid="profile.auth_gate"
        >
          <div className="w-20 h-20 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
            <LogIn className="w-8 h-8 text-accent" />
          </div>
          <div>
            <p className="font-display font-bold text-foreground text-xl">
              Sign in to Streameo
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">
              View your profile, share videos, and connect with creators.
            </p>
          </div>
          <Button
            onClick={() => setShowAuthModal(true)}
            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-8 transition-smooth"
            data-ocid="profile.login_button"
          >
            Sign in
          </Button>
        </div>
        <AuthModal
          open={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          defaultTab="login"
        />
      </Layout>
    );
  }

  if (isLoading || !profile) {
    return (
      <Layout
        header={
          <ProfilePageHeader onSettings={() => navigate({ to: "/settings" })} />
        }
      >
        <div
          className="animate-pulse space-y-0"
          data-ocid="profile.loading_state"
        >
          <div className="h-44 bg-muted" />
          <div className="px-4 -mt-12 flex items-end justify-between pb-4">
            <div className="w-24 h-24 rounded-full bg-muted border-4 border-background" />
            <div className="w-24 h-8 rounded-full bg-muted" />
          </div>
          <div className="px-4 space-y-2 mt-2">
            <div className="w-40 h-5 rounded bg-muted" />
            <div className="w-28 h-4 rounded bg-muted" />
            <div className="w-64 h-4 rounded bg-muted" />
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout
      header={
        <ProfilePageHeader onSettings={() => navigate({ to: "/settings" })} />
      }
    >
      <div data-ocid="profile.page">
        <ProfileHeader
          profile={profile}
          isOwn={isOwn}
          onEditProfile={() => setIsEditing(true)}
        />

        {/* Content Tabs */}
        <Tabs defaultValue="videos" className="mt-2">
          <TabsList
            className="w-full bg-transparent border-b border-border/40 rounded-none h-10 px-4 gap-0"
            data-ocid="profile.tabs"
          >
            <TabsTrigger
              value="videos"
              className="flex-1 gap-1.5 rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent pb-2 text-xs font-semibold"
              data-ocid="profile.videos_tab"
            >
              <Grid3X3 className="w-4 h-4" />
              Videos
            </TabsTrigger>
            <TabsTrigger
              value="saved"
              className="flex-1 gap-1.5 rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent pb-2 text-xs font-semibold"
              data-ocid="profile.saved_tab"
            >
              <Bookmark className="w-4 h-4" />
              Saved
            </TabsTrigger>
            <TabsTrigger
              value="groups"
              className="flex-1 gap-1.5 rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent pb-2 text-xs font-semibold"
              data-ocid="profile.groups_tab"
            >
              <Users className="w-4 h-4" />
              Groups
            </TabsTrigger>
            <TabsTrigger
              value="pages"
              className="flex-1 gap-1.5 rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:text-accent pb-2 text-xs font-semibold"
              data-ocid="profile.pages_tab"
            >
              <FileText className="w-4 h-4" />
              Pages
            </TabsTrigger>
          </TabsList>

          <TabsContent value="videos" className="mt-0">
            <VideoGrid
              videos={videos}
              isLoading={videosLoading}
              emptyMessage="No videos yet"
              emptySubtext="Your videos will appear here."
              ocidPrefix="profile"
            />
          </TabsContent>

          <TabsContent value="saved" className="mt-0">
            <VideoGrid
              videos={videos.slice(0, 3)}
              isLoading={false}
              emptyMessage="No saved videos"
              emptySubtext="Tap the bookmark icon on any video to save it."
              ocidPrefix="profile_saved"
            />
          </TabsContent>

          <TabsContent value="groups" className="mt-0 px-4 py-3 space-y-3">
            {sampleGroups
              .filter((g) => g.isMember)
              .map((group, i) => (
                <div
                  key={group.id}
                  className="flex items-center gap-3 bg-card border border-border/60 rounded-xl p-3"
                  data-ocid={`profile.group.${i + 1}`}
                >
                  {group.avatarUrl && (
                    <img
                      src={group.avatarUrl}
                      alt={group.name}
                      className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm truncate">
                      {group.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {Number(group.memberCount).toLocaleString()} members ·{" "}
                      {group.category}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full text-xs border-border/60 transition-smooth"
                    onClick={() => navigate({ to: "/groups" })}
                  >
                    View
                  </Button>
                </div>
              ))}
            {sampleGroups.filter((g) => g.isMember).length === 0 && (
              <div
                className="text-center py-12"
                data-ocid="profile.groups.empty_state"
              >
                <p className="text-sm text-muted-foreground">
                  No groups joined yet
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="pages" className="mt-0 px-4 py-3 space-y-3">
            {samplePages
              .filter((p) => p.isFollowing)
              .map((page, i) => (
                <div
                  key={page.id}
                  className="flex items-center gap-3 bg-card border border-border/60 rounded-xl p-3"
                  data-ocid={`profile.page.${i + 1}`}
                >
                  {page.avatarUrl && (
                    <img
                      src={page.avatarUrl}
                      alt={page.name}
                      className="w-11 h-11 rounded-lg object-cover flex-shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground text-sm truncate">
                      {page.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {Number(page.followerCount).toLocaleString()} followers ·{" "}
                      {page.category}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="rounded-full text-xs border-border/60 transition-smooth"
                    onClick={() => navigate({ to: "/pages" })}
                  >
                    View
                  </Button>
                </div>
              ))}
            {samplePages.filter((p) => p.isFollowing).length === 0 && (
              <div
                className="text-center py-12"
                data-ocid="profile.pages.empty_state"
              >
                <p className="text-sm text-muted-foreground">
                  No pages followed yet
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {profile && (
        <EditProfileModal
          open={isEditing}
          onClose={() => setIsEditing(false)}
          profile={profile}
          isSaving={isSaving}
          onSave={updateProfile}
        />
      )}
    </Layout>
  );
}
