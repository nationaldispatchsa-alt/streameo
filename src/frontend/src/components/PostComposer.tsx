import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Image, Loader2, Send, Video, X } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

interface PostComposerProps {
  authorName: string;
  authorAvatar?: string;
  placeholder?: string;
  onPost: (
    content: string,
    imageUrl?: string,
    videoUrl?: string,
  ) => Promise<void>;
  compact?: boolean;
}

export function PostComposer({
  authorName,
  authorAvatar,
  placeholder = "Share something with the group...",
  onPost,
  compact = false,
}: PostComposerProps) {
  const [text, setText] = useState("");
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<"image" | "video" | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isPosting, setIsPosting] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);

  const handleMedia = (file: File, type: "image" | "video") => {
    setIsUploading(true);
    // Create object URL for preview; production would upload via object-storage extension
    const url = URL.createObjectURL(file);
    setMediaUrl(url);
    setMediaType(type);
    setIsUploading(false);
  };

  const handlePost = async () => {
    if (!text.trim() && !mediaUrl) return;
    setIsPosting(true);
    try {
      await onPost(
        text.trim(),
        mediaType === "image" ? (mediaUrl ?? undefined) : undefined,
        mediaType === "video" ? (mediaUrl ?? undefined) : undefined,
      );
      setText("");
      setMediaUrl(null);
      setMediaType(null);
      toast.success("Posted!");
    } catch {
      toast.error("Failed to post. Try again.");
    } finally {
      setIsPosting(false);
    }
  };

  const canPost =
    (text.trim().length > 0 || !!mediaUrl) && !isPosting && !isUploading;

  return (
    <div
      className="bg-card border border-border/60 rounded-2xl p-4"
      data-ocid="post.composer"
    >
      <div className="flex gap-3">
        <Avatar className="w-9 h-9 shrink-0 border border-border">
          <AvatarImage src={authorAvatar} alt={authorName} />
          <AvatarFallback className="bg-accent/20 text-accent text-xs font-bold">
            {authorName.slice(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder}
            rows={compact ? 2 : 3}
            className="bg-muted border-0 resize-none text-sm focus-visible:ring-1 focus-visible:ring-accent/50 rounded-xl"
            data-ocid="post.textarea"
          />

          {/* Media preview */}
          {mediaUrl && (
            <div className="relative mt-2 rounded-xl overflow-hidden border border-border/60">
              {mediaType === "image" ? (
                <img
                  src={mediaUrl}
                  alt="Preview"
                  className="w-full max-h-48 object-cover"
                />
              ) : (
                <video
                  src={mediaUrl}
                  className="w-full max-h-48 object-cover"
                  controls
                  preload="metadata"
                >
                  <track kind="captions" />
                </video>
              )}
              <button
                type="button"
                onClick={() => {
                  setMediaUrl(null);
                  setMediaType(null);
                }}
                className="absolute top-2 right-2 w-6 h-6 bg-background/80 rounded-full flex items-center justify-center hover:bg-background transition-colors"
                aria-label="Remove media"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Toolbar */}
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-1">
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleMedia(f, "image");
                  e.target.value = "";
                }}
              />
              <input
                ref={videoInputRef}
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleMedia(f, "video");
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                onClick={() => imageInputRef.current?.click()}
                disabled={isUploading}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs text-muted-foreground hover:bg-muted hover:text-accent transition-smooth"
                data-ocid="post.upload_image_button"
              >
                {isUploading && mediaType === "image" ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Image className="w-3.5 h-3.5" />
                )}
                Photo
              </button>
              <button
                type="button"
                onClick={() => videoInputRef.current?.click()}
                disabled={isUploading}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs text-muted-foreground hover:bg-muted hover:text-accent transition-smooth"
                data-ocid="post.upload_video_button"
              >
                {isUploading && mediaType === "video" ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Video className="w-3.5 h-3.5" />
                )}
                Video
              </button>
            </div>

            <Button
              type="button"
              size="sm"
              onClick={handlePost}
              disabled={!canPost}
              className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 h-8 px-4 text-xs font-semibold disabled:opacity-40"
              data-ocid="post.submit_button"
            >
              {isPosting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <>
                  <Send className="w-3.5 h-3.5 mr-1" /> Post
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
