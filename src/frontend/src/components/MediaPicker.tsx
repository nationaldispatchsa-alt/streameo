import { Button } from "@/components/ui/button";
import type { MessageMedia } from "@/types/chat";
import { FileAudio, Film, Image as ImageIcon, X } from "lucide-react";
import { useRef } from "react";

interface MediaPickerProps {
  onSelect: (media: MessageMedia) => void;
  onClose: () => void;
}

const ACCEPT_IMAGE = "image/jpeg,image/png,image/webp,image/gif";
const ACCEPT_VIDEO = "video/mp4,video/webm,video/ogg";
const ACCEPT_AUDIO = "audio/mp3,audio/mpeg,audio/wav,audio/ogg,audio/m4a";

export function MediaPicker({ onSelect, onClose }: MediaPickerProps) {
  const imageRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File, type: "image" | "video" | "audio") => {
    const url = URL.createObjectURL(file);
    const media: MessageMedia = { type, url };
    if (type === "video" || type === "audio") {
      const el =
        type === "video"
          ? document.createElement("video")
          : document.createElement("audio");
      el.preload = "metadata";
      el.onloadedmetadata = () => {
        media.duration = el.duration;
      };
      el.src = url;
    }
    onSelect(media);
    onClose();
  };

  const options = [
    {
      label: "Photo",
      icon: <ImageIcon className="w-5 h-5" />,
      color:
        "text-chart-4 bg-chart-4/10 border-chart-4/30 hover:border-chart-4/60",
      action: () => imageRef.current?.click(),
      accept: ACCEPT_IMAGE,
      ref: imageRef,
      fileType: "image" as const,
      ocid: "chat_thread.attach_photo_button",
    },
    {
      label: "Video",
      icon: <Film className="w-5 h-5" />,
      color:
        "text-chart-2 bg-chart-2/10 border-chart-2/30 hover:border-chart-2/60",
      action: () => videoRef.current?.click(),
      accept: ACCEPT_VIDEO,
      ref: videoRef,
      fileType: "video" as const,
      ocid: "chat_thread.attach_video_button",
    },
    {
      label: "Audio",
      icon: <FileAudio className="w-5 h-5" />,
      color: "text-accent bg-accent/10 border-accent/30 hover:border-accent/60",
      action: () => audioRef.current?.click(),
      accept: ACCEPT_AUDIO,
      ref: audioRef,
      fileType: "audio" as const,
      ocid: "chat_thread.attach_audio_button",
    },
  ];

  return (
    <div
      className="absolute bottom-full left-0 mb-2 bg-popover border border-border/60 rounded-2xl shadow-lg-dark p-3 flex gap-3 items-center z-50"
      data-ocid="chat_thread.media_picker"
    >
      {options.map((opt) => (
        <div key={opt.label} className="flex flex-col items-center gap-1">
          <button
            type="button"
            onClick={opt.action}
            className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-smooth ${opt.color}`}
            aria-label={`Attach ${opt.label}`}
            data-ocid={opt.ocid}
          >
            {opt.icon}
          </button>
          <span className="text-[10px] text-muted-foreground font-medium">
            {opt.label}
          </span>
          <input
            ref={opt.ref}
            type="file"
            accept={opt.accept}
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file, opt.fileType);
              e.target.value = "";
            }}
          />
        </div>
      ))}

      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onClose}
        className="w-8 h-8 rounded-full text-muted-foreground hover:text-foreground ml-1"
        aria-label="Close media picker"
        data-ocid="chat_thread.media_picker_close"
      >
        <X className="w-4 h-4" />
      </Button>
    </div>
  );
}
