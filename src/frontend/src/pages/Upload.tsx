import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { mockBackend } from "@/mocks/backend";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  CheckCircle2,
  LogIn,
  Music,
  Upload as UploadIcon,
  Video,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiSpotify } from "react-icons/si";
import { toast } from "sonner";

const MAX_CAPTION = 150;

function FileDrop({
  icon: Icon,
  accept,
  file,
  label,
  hint,
  onFile,
  onClear,
  ocidZone,
}: {
  icon: typeof Video;
  accept: string;
  file: File | null;
  label: string;
  hint: string;
  onFile: (f: File) => void;
  onClear: () => void;
  ocidZone: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="space-y-1.5">
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        data-ocid={`${ocidZone}_dropzone`}
        className={`w-full border-2 border-dashed rounded-xl p-5 flex flex-col items-center gap-3 cursor-pointer transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
          file
            ? "border-accent/70 bg-accent/5"
            : "border-border hover:border-accent/50 hover:bg-muted/20"
        }`}
      >
        <Icon
          className={`w-7 h-7 ${file ? "text-accent" : "text-muted-foreground"}`}
        />
        {file ? (
          <div className="flex items-center gap-2 min-w-0 max-w-full px-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-accent" />
            <span className="text-sm font-medium text-accent truncate">
              {file.name}
            </span>
            <span className="text-xs text-muted-foreground shrink-0">
              ({(file.size / 1024 / 1024).toFixed(1)} MB)
            </span>
          </div>
        ) : (
          <span className="text-sm text-muted-foreground text-center">
            {hint}
          </span>
        )}
      </button>
      {file && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClear();
          }}
          data-ocid={`${ocidZone}_clear`}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-smooth focus-visible:outline-none"
          aria-label={`Remove ${label}`}
        >
          <X className="w-3 h-3" /> Remove
        </button>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
        }}
        data-ocid={`${ocidZone}_input`}
      />
    </div>
  );
}

function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
      <div
        className="h-full bg-accent rounded-full transition-all duration-300"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

function LoginPrompt({ onLogin }: { onLogin: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-5 text-center py-12"
      data-ocid="upload.login_prompt"
    >
      <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">
        <LogIn className="w-7 h-7 text-accent" />
      </div>
      <div className="space-y-1.5">
        <h2 className="font-display font-bold text-xl text-foreground">
          Sign in to upload
        </h2>
        <p className="text-sm text-muted-foreground max-w-xs">
          You need to be signed in with Internet Identity to share videos on
          Stremeo.
        </p>
      </div>
      <Button
        onClick={onLogin}
        className="bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth font-semibold gap-2"
        data-ocid="upload.login_button"
      >
        <LogIn className="w-4 h-4" />
        Sign in with Internet Identity
      </Button>
    </div>
  );
}

// Simulate async upload with fake progress ticks
async function simulateUpload(onProgress: (p: number) => void): Promise<void> {
  const steps = [10, 25, 40, 60, 75, 88, 95, 100];
  for (const step of steps) {
    await new Promise<void>((r) => setTimeout(r, 200 + Math.random() * 150));
    onProgress(step);
  }
}

export default function Upload() {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading, login } = useAuth();

  // Read URL params for pre-population (?soundName=...&audioUrl=...)
  const search = useSearch({ strict: false }) as Record<string, string>;
  const prefillSoundName = (search?.soundName as string) ?? "";
  const prefillAudioUrl = (search?.audioUrl as string) ?? "";

  const [creatorName, setCreatorName] = useState("");
  const [caption, setCaption] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState(prefillAudioUrl);
  const [soundName, setSoundName] = useState(prefillSoundName);
  const [artistName, setArtistName] = useState("");
  const [spotifyUrl, setSpotifyUrl] = useState("");
  const [progress, setProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Keep pre-fills in sync if search params change
  useEffect(() => {
    if (prefillSoundName) setSoundName(prefillSoundName);
    if (prefillAudioUrl) setAudioUrl(prefillAudioUrl);
  }, [prefillSoundName, prefillAudioUrl]);

  // Validation
  const hasAudio = !!(audioFile || audioUrl.trim());
  const soundNameRequired = hasAudio && !soundName.trim();
  const canSubmit =
    !!videoFile &&
    !!creatorName.trim() &&
    caption.trim().length > 0 &&
    caption.length <= MAX_CAPTION &&
    !soundNameRequired;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || isSubmitting) return;

    setIsSubmitting(true);
    setProgress(0);

    try {
      // Simulate progress while the "upload" runs
      const progressPromise = simulateUpload(setProgress);

      const soundId = hasAudio ? `sound-${Date.now()}` : "";
      const videoObjectUrl = URL.createObjectURL(videoFile!);

      await progressPromise;

      await mockBackend.addVideoWithAudio(
        creatorName.trim(),
        caption.trim(),
        videoObjectUrl,
        "",
        soundId,
      );

      toast.success("Video posted successfully!", {
        description: "Your clip is live on the Stremeo feed.",
      });
      void navigate({ to: "/" });
    } catch {
      toast.error("Upload failed. Please try again.");
      setProgress(0);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-dvh bg-background flex flex-col">
      <Header />

      <main className="flex-1 flex items-start justify-center pt-20 pb-10 px-4">
        <div
          className="w-full max-w-lg bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6 shadow-md-dark"
          data-ocid="upload.panel"
        >
          {/* Title */}
          <div>
            <h1 className="font-display font-bold text-2xl text-foreground tracking-tight">
              Upload Video
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Share your clip with the Stremeo community.
            </p>
          </div>

          {/* Auth gate */}
          {isLoading ? (
            <div className="py-10 flex justify-center">
              <span
                className="w-6 h-6 rounded-full border-2 border-accent/30 border-t-accent animate-spin"
                data-ocid="upload.loading_state"
              />
            </div>
          ) : !isAuthenticated ? (
            <LoginPrompt onLogin={login} />
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* ── Video ── */}
              <div className="space-y-1.5">
                <Label className="text-foreground font-medium">
                  Video <span className="text-destructive">*</span>
                </Label>
                <FileDrop
                  icon={Video}
                  accept="video/*"
                  file={videoFile}
                  label="video"
                  hint="Tap to select a video (MP4, MOV, WebM)"
                  onFile={setVideoFile}
                  onClear={() => setVideoFile(null)}
                  ocidZone="upload.video"
                />
              </div>

              {/* ── Creator name ── */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="creator-name"
                  className="text-foreground font-medium"
                >
                  Your name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="creator-name"
                  placeholder="e.g. Alex Rivera"
                  value={creatorName}
                  onChange={(e) => setCreatorName(e.target.value)}
                  className="bg-background border-input"
                  data-ocid="upload.creator_name_input"
                />
              </div>

              {/* ── Caption ── */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label
                    htmlFor="caption"
                    className="text-foreground font-medium"
                  >
                    Caption <span className="text-destructive">*</span>
                  </Label>
                  <span
                    className={`text-xs font-mono transition-colors ${
                      caption.length > MAX_CAPTION
                        ? "text-destructive"
                        : caption.length > MAX_CAPTION * 0.8
                          ? "text-chart-5"
                          : "text-muted-foreground"
                    }`}
                    data-ocid="upload.caption_count"
                  >
                    {caption.length}/{MAX_CAPTION}
                  </span>
                </div>
                <Textarea
                  id="caption"
                  placeholder="Describe your video, add hashtags…"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  rows={3}
                  maxLength={MAX_CAPTION + 10}
                  className="bg-background border-input resize-none"
                  data-ocid="upload.caption_textarea"
                />
                {caption.length > MAX_CAPTION && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="upload.caption_field_error"
                  >
                    Caption is too long ({caption.length - MAX_CAPTION} chars
                    over limit)
                  </p>
                )}
              </div>

              {/* ── Audio section ── */}
              <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-accent" />
                  <span className="text-sm font-semibold text-foreground">
                    Audio track
                  </span>
                  <span className="text-xs text-muted-foreground">
                    (optional)
                  </span>
                </div>

                {/* Audio file upload */}
                <div className="space-y-1.5">
                  <Label className="text-sm text-muted-foreground">
                    Upload audio file
                  </Label>
                  <FileDrop
                    icon={Music}
                    accept="audio/mp3,audio/wav,audio/ogg,audio/*"
                    file={audioFile}
                    label="audio"
                    hint="Tap to attach audio (MP3, WAV, OGG)"
                    onFile={(f) => {
                      setAudioFile(f);
                      setAudioUrl("");
                    }}
                    onClear={() => setAudioFile(null)}
                    ocidZone="upload.audio"
                  />
                </div>

                {/* Audio URL */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="audio-url"
                    className="text-sm text-muted-foreground"
                  >
                    Or paste audio URL
                  </Label>
                  <Input
                    id="audio-url"
                    placeholder="https://example.com/track.mp3"
                    value={audioUrl}
                    onChange={(e) => {
                      setAudioUrl(e.target.value);
                      if (e.target.value) setAudioFile(null);
                    }}
                    className="bg-background border-input text-sm"
                    data-ocid="upload.audio_url_input"
                  />
                </div>

                {/* Sound name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="sound-name"
                    className="text-sm text-foreground font-medium"
                  >
                    Sound name
                    {hasAudio && (
                      <span className="text-destructive ml-1">*</span>
                    )}
                    {!hasAudio && (
                      <span className="text-xs text-muted-foreground font-normal ml-1">
                        (required if audio added)
                      </span>
                    )}
                  </Label>
                  <Input
                    id="sound-name"
                    placeholder="e.g. Midnight Drive"
                    value={soundName}
                    onChange={(e) => setSoundName(e.target.value)}
                    className="bg-background border-input text-sm"
                    data-ocid="upload.sound_name_input"
                  />
                  {soundNameRequired && (
                    <p
                      className="text-xs text-destructive"
                      data-ocid="upload.sound_name_field_error"
                    >
                      Sound name is required when audio is attached
                    </p>
                  )}
                </div>

                {/* Artist name */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="artist-name"
                    className="text-sm text-muted-foreground"
                  >
                    Artist name{" "}
                    <span className="text-xs font-normal">(optional)</span>
                  </Label>
                  <Input
                    id="artist-name"
                    placeholder="e.g. Kai Nakamura"
                    value={artistName}
                    onChange={(e) => setArtistName(e.target.value)}
                    className="bg-background border-input text-sm"
                    data-ocid="upload.artist_name_input"
                  />
                </div>

                {/* Spotify URL */}
                <div className="space-y-1.5">
                  <Label
                    htmlFor="spotify-url"
                    className="text-sm text-muted-foreground flex items-center gap-1.5"
                  >
                    <SiSpotify className="w-3.5 h-3.5 text-[#1DB954]" />
                    Spotify link{" "}
                    <span className="text-xs font-normal">(optional)</span>
                  </Label>
                  <Input
                    id="spotify-url"
                    placeholder="https://open.spotify.com/track/…"
                    value={spotifyUrl}
                    onChange={(e) => setSpotifyUrl(e.target.value)}
                    className="bg-background border-input text-sm"
                    data-ocid="upload.spotify_url_input"
                  />
                </div>
              </div>

              {/* Progress bar (visible during upload) */}
              {isSubmitting && (
                <div className="space-y-1.5" data-ocid="upload.loading_state">
                  <ProgressBar progress={progress} />
                  <p className="text-xs text-muted-foreground text-center">
                    Uploading… {progress}%
                  </p>
                </div>
              )}

              {/* Submit */}
              <Button
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth font-semibold gap-2"
                disabled={isSubmitting || !canSubmit}
                data-ocid="upload.submit_button"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-accent-foreground/30 border-t-accent-foreground animate-spin" />
                    Uploading…
                  </>
                ) : (
                  <>
                    <UploadIcon className="w-4 h-4" />
                    Post video
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
