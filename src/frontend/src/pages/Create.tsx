import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { Camera, ImagePlus, Lock, Music, Upload, Video } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type MediaTab = "video" | "photo" | "audio";

function CreateHeader() {
  return (
    <div className="h-14 flex items-center px-4 bg-card border-b border-border/60">
      <h1 className="font-display font-bold text-xl text-foreground">Create</h1>
    </div>
  );
}

export default function Create() {
  const { isAuthenticated, login, isLoading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<MediaTab>("video");
  const [caption, setCaption] = useState("");
  const [spotifyUrl, setSpotifyUrl] = useState("");

  const tabs: { id: MediaTab; label: string; icon: React.ReactNode }[] = [
    { id: "video", label: "Video", icon: <Video className="w-4 h-4" /> },
    { id: "photo", label: "Photo", icon: <ImagePlus className="w-4 h-4" /> },
    { id: "audio", label: "Audio", icon: <Music className="w-4 h-4" /> },
  ];

  const handlePost = () => {
    if (!caption.trim()) {
      toast.error("Please add a caption");
      return;
    }
    toast.success("Post created! It will appear in the feed shortly.");
    setCaption("");
    setSpotifyUrl("");
  };

  return (
    <Layout header={<CreateHeader />}>
      <div className="px-4 pt-4 pb-6 max-w-lg mx-auto" data-ocid="create.page">
        {!authLoading && !isAuthenticated ? (
          <div
            className="flex flex-col items-center justify-center py-20 gap-5 text-center"
            data-ocid="create.auth_gate"
          >
            <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Lock className="w-7 h-7 text-accent" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground text-lg">
                Sign in to create
              </p>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                Upload videos, photos, and audio clips to share with the world.
              </p>
            </div>
            <Button
              onClick={login}
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-6 transition-smooth"
              data-ocid="create.login_button"
            >
              Sign in to get started
            </Button>
          </div>
        ) : (
          <>
            {/* Media type tabs */}
            <div
              className="flex gap-1 bg-muted rounded-xl p-1 mb-5"
              data-ocid="create.type_tabs"
            >
              {tabs.map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    activeTab === tab.id
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-ocid={`create.${tab.id}_tab`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Upload zone */}
            <div
              className="border-2 border-dashed border-border/60 rounded-2xl flex flex-col items-center justify-center py-16 px-6 mb-5 bg-card/30 hover:border-accent/50 hover:bg-accent/5 transition-all duration-200 cursor-pointer"
              data-ocid="create.dropzone"
            >
              {activeTab === "video" && (
                <Video className="w-12 h-12 text-muted-foreground/40 mb-3" />
              )}
              {activeTab === "photo" && (
                <Camera className="w-12 h-12 text-muted-foreground/40 mb-3" />
              )}
              {activeTab === "audio" && (
                <Music className="w-12 h-12 text-muted-foreground/40 mb-3" />
              )}
              <p className="text-foreground font-semibold text-center">
                Tap to upload {activeTab}
              </p>
              <p className="text-sm text-muted-foreground mt-1 text-center">
                {activeTab === "video" && "MP4, MOV up to 500MB"}
                {activeTab === "photo" && "JPG, PNG, WEBP up to 50MB"}
                {activeTab === "audio" && "MP3, WAV, AAC up to 100MB"}
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4 rounded-full border-accent/40 text-accent hover:bg-accent/10"
                data-ocid="create.upload_button"
              >
                <Upload className="w-4 h-4 mr-1.5" />
                Browse files
              </Button>
            </div>

            {/* Caption */}
            <div className="space-y-2 mb-4">
              <Label htmlFor="caption" className="text-sm font-semibold">
                Caption
              </Label>
              <Textarea
                id="caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="What's this about? Add hashtags…"
                rows={3}
                className="rounded-xl bg-card border-input resize-none"
                data-ocid="create.caption_textarea"
              />
            </div>

            {/* Spotify link */}
            {activeTab === "video" && (
              <div className="space-y-2 mb-6">
                <Label
                  htmlFor="spotify"
                  className="text-sm font-semibold flex items-center gap-1.5"
                >
                  <Music className="w-4 h-4 text-accent" />
                  Spotify link (optional)
                </Label>
                <Input
                  id="spotify"
                  value={spotifyUrl}
                  onChange={(e) => setSpotifyUrl(e.target.value)}
                  placeholder="https://open.spotify.com/track/…"
                  className="rounded-xl bg-card border-input"
                  data-ocid="create.spotify_input"
                />
              </div>
            )}

            {/* Post button */}
            <Button
              onClick={handlePost}
              className="w-full rounded-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold py-3 text-base transition-smooth"
              data-ocid="create.submit_button"
            >
              Post to Streameo
            </Button>
          </>
        )}
      </div>
    </Layout>
  );
}
