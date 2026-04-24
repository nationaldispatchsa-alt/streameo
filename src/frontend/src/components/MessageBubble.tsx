import type { Message } from "@/types/chat";
import { Check, CheckCheck, FileAudio, Play } from "lucide-react";
import { useState } from "react";
import { VoiceMessagePlayer } from "./VoiceMessagePlayer";

interface MessageBubbleProps {
  message: Message;
  index: number;
}

function formatTime(ns: bigint): string {
  const ms = Number(ns / BigInt(1_000_000));
  return new Date(ms).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ReadStatus({ isRead, isMe }: { isRead: boolean; isMe: boolean }) {
  if (!isMe) return null;
  return (
    <span
      className={`inline-flex items-center ml-1 ${isRead ? "text-accent" : "text-accent-foreground/50"}`}
    >
      {isRead ? (
        <CheckCheck className="w-3 h-3" />
      ) : (
        <Check className="w-3 h-3" />
      )}
    </span>
  );
}

function ImagePreview({ url }: { url: string }) {
  const [expanded, setExpanded] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") setExpanded(true);
  };

  return (
    <>
      <button
        type="button"
        className="mb-1 rounded-xl overflow-hidden cursor-pointer block w-full text-left"
        onClick={() => setExpanded(true)}
        onKeyDown={handleKeyDown}
        data-ocid="chat_thread.media_image"
        aria-label="View shared media"
      >
        <img
          src={url}
          alt="Shared media"
          className="w-full max-w-[220px] object-cover rounded-xl border border-border/30"
        />
      </button>
      {expanded && (
        <button
          type="button"
          className="fixed inset-0 z-[200] bg-background/95 flex items-center justify-center w-full h-full border-0"
          onClick={() => setExpanded(false)}
          aria-label="Close media viewer"
        >
          <img
            src={url}
            alt="Expanded shared media"
            className="max-w-full max-h-full rounded-xl"
          />
        </button>
      )}
    </>
  );
}

function MediaAttachment({
  message,
  isMe,
}: { message: Message; isMe: boolean }) {
  const media = message.media;
  if (!media) return null;

  if (media.type === "audio") {
    return (
      <div className="mb-1">
        <VoiceMessagePlayer
          audioUrl={media.url}
          duration={media.duration}
          isMe={isMe}
        />
      </div>
    );
  }

  if (media.type === "image") {
    return <ImagePreview url={media.url} />;
  }

  if (media.type === "video") {
    return (
      <div
        className="mb-1 rounded-xl overflow-hidden relative max-w-[220px]"
        data-ocid="chat_thread.media_video"
      >
        {media.thumbnailUrl ? (
          <div className="relative">
            <img
              src={media.thumbnailUrl}
              alt="Video preview"
              className="w-full rounded-xl object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-background/70 flex items-center justify-center border border-border/60">
                <Play className="w-5 h-5 text-foreground ml-0.5" />
              </div>
            </div>
          </div>
        ) : (
          <video
            src={media.url}
            controls
            className="w-full rounded-xl max-h-40"
          >
            <track kind="captions" />
          </video>
        )}
      </div>
    );
  }

  return (
    <div className="mb-1 flex items-center gap-2 px-2 py-1.5 rounded-lg bg-muted/40 border border-border/40">
      <FileAudio className="w-4 h-4 text-muted-foreground" />
      <span className="text-xs text-muted-foreground truncate">Attachment</span>
    </div>
  );
}

export function MessageBubble({ message, index }: MessageBubbleProps) {
  const isMe = message.senderPrincipal === "me";
  const ts = formatTime(message.createdAt);
  const hasText = message.text.trim().length > 0;
  const hasMedia = !!message.media;

  return (
    <div
      className={`flex ${isMe ? "justify-end" : "justify-start"} px-1`}
      data-ocid={`chat_thread.item.${index}`}
    >
      <div
        className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm break-words leading-relaxed shadow-sm ${
          isMe
            ? "bg-accent text-accent-foreground rounded-br-sm"
            : "bg-card border border-border text-foreground rounded-bl-sm"
        }`}
      >
        {hasMedia && <MediaAttachment message={message} isMe={isMe} />}
        {hasText && <p className="leading-snug">{message.text}</p>}

        <p
          className={`text-[10px] mt-1 select-none flex items-center gap-0.5 ${
            isMe
              ? "justify-end text-accent-foreground/55"
              : "text-muted-foreground"
          }`}
        >
          {ts}
          <ReadStatus isRead={message.isRead} isMe={isMe} />
        </p>
      </div>
    </div>
  );
}
