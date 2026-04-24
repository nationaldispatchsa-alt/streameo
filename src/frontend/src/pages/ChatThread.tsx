import { ChatCameraCapture } from "@/components/ChatCameraCapture";
import { MediaPicker } from "@/components/MediaPicker";
import { MessageBubble } from "@/components/MessageBubble";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import {
  useConversationName,
  useMarkConversationRead,
} from "@/hooks/use-conversations";
import { useMessages, useSendMessage } from "@/hooks/use-messages";
import type { MessageMedia } from "@/types/chat";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Camera,
  MessageCircleOff,
  Mic,
  MicOff,
  Paperclip,
  Send,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

type RecordingState = "idle" | "recording" | "recorded";

function useVoiceRecorder() {
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const [state, setState] = useState<RecordingState>("idle");
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [duration, setDuration] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        setRecordedBlob(blob);
        setState("recorded");
        for (const track of stream.getTracks()) {
          track.stop();
        }
      };
      recorder.start(100);
      recorderRef.current = recorder;
      setState("recording");
      setDuration(0);
      timerRef.current = setInterval(() => setDuration((d) => d + 1), 1000);
    } catch {
      // Microphone access denied — stay idle
    }
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const reset = () => {
    setRecordedBlob(null);
    setState("idle");
    setDuration(0);
  };

  return {
    state,
    recordedBlob,
    duration,
    startRecording,
    stopRecording,
    reset,
  };
}

export default function ChatThread() {
  const { conversationId } = useParams({ from: "/chat/$conversationId" });
  const navigate = useNavigate();
  const { principal } = useAuth();
  const participantName = useConversationName(conversationId);
  const { data, isLoading } = useMessages(conversationId);
  const { mutate: sendMessage, isPending } = useSendMessage();
  const { mutate: markRead } = useMarkConversationRead();

  const [text, setText] = useState("");
  const [showMediaPicker, setShowMediaPicker] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [pendingMedia, setPendingMedia] = useState<MessageMedia | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const voice = useVoiceRecorder();

  // Mark as read on open
  useEffect(() => {
    markRead(conversationId);
  }, [conversationId, markRead]);

  const messages = data?.messages ?? [];

  // Auto-scroll to newest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  const handleSend = () => {
    const trimmed = text.trim();
    if ((!trimmed && !pendingMedia) || isPending) return;
    sendMessage({
      conversationId,
      text: trimmed,
      media: pendingMedia ?? undefined,
    });
    setText("");
    setPendingMedia(null);
    inputRef.current?.focus();
  };

  const handleVoiceSend = () => {
    if (!voice.recordedBlob || isPending) return;
    const url = URL.createObjectURL(voice.recordedBlob);
    const media: MessageMedia = {
      type: "audio",
      url,
      duration: voice.duration,
    };
    sendMessage({ conversationId, text: "", media });
    voice.reset();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const initials = participantName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  // Determine if user is currently looking at someone else's thread
  const otherSenderExists = messages.some(
    (m) => m.senderPrincipal !== "me" && m.senderPrincipal !== principal,
  );

  const formatDur = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div
      className="h-dvh bg-background flex flex-col"
      data-ocid="chat_thread.page"
    >
      {/* Sticky top header */}
      <div className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center gap-3 px-3 bg-card/90 border-b border-border header-blur">
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full text-foreground/70 hover:text-accent hover:bg-accent/10 -ml-1 shrink-0"
          onClick={() => void navigate({ to: "/chat" })}
          aria-label="Back to messages"
          data-ocid="chat_thread.back_button"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>

        <div className="flex items-center gap-2.5 flex-1 min-w-0">
          <div className="relative shrink-0">
            <div className="w-8 h-8 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center">
              <span className="text-xs font-bold text-accent">{initials}</span>
            </div>
            {otherSenderExists && (
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-chart-3 border-2 border-card" />
            )}
          </div>
          <div className="min-w-0">
            <p className="font-display font-semibold text-foreground text-sm truncate leading-tight">
              {participantName}
            </p>
            <p className="text-[10px] text-accent/70 leading-tight">
              {otherSenderExists ? "● Active now" : "Active on Streameo"}
            </p>
          </div>
        </div>
      </div>

      {/* Messages scroll area */}
      <div
        className="flex-1 overflow-y-auto pt-16 pb-24 px-4 space-y-2"
        data-ocid="chat_thread.list"
      >
        {isLoading ? (
          <div
            className="space-y-3 mt-6 px-2"
            data-ocid="chat_thread.loading_state"
          >
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`flex ${i % 3 === 0 ? "justify-end" : "justify-start"}`}
              >
                <Skeleton
                  className={`h-10 rounded-2xl ${i % 3 === 0 ? "w-44 rounded-br-sm" : "w-56 rounded-bl-sm"}`}
                />
              </div>
            ))}
          </div>
        ) : messages.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center h-full gap-3 text-center py-16 min-h-[50vh]"
            data-ocid="chat_thread.empty_state"
          >
            <div className="w-12 h-12 rounded-full bg-muted border border-border flex items-center justify-center">
              <MessageCircleOff className="w-5 h-5 text-muted-foreground/50" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                No messages yet
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Say hello to {participantName}!
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="flex justify-center py-2">
              <span className="text-[10px] text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
                {formatDateLabel(messages[0].createdAt)}
              </span>
            </div>
            {messages.map((msg, i) => (
              <MessageBubble key={msg.id} message={msg} index={i + 1} />
            ))}
          </>
        )}
        <div ref={bottomRef} aria-hidden />
      </div>

      {/* Pending media preview */}
      {pendingMedia && (
        <div className="fixed bottom-16 left-0 right-0 bg-card/95 border-t border-border/50 px-4 py-2 flex items-center gap-3">
          <div className="flex-1 min-w-0">
            {pendingMedia.type === "image" && (
              <img
                src={pendingMedia.url}
                alt="Attachment preview"
                className="h-16 rounded-lg object-cover border border-border/40"
              />
            )}
            {pendingMedia.type === "video" && (
              <div className="h-16 w-28 rounded-lg bg-muted border border-border/40 flex items-center justify-center text-xs text-muted-foreground">
                🎥 Video
              </div>
            )}
            {pendingMedia.type === "audio" && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="text-accent text-base">🎤</span> Audio ready to
                send
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="w-7 h-7 rounded-full shrink-0"
            onClick={() => setPendingMedia(null)}
            aria-label="Remove attachment"
          >
            ×
          </Button>
        </div>
      )}

      {/* Voice recording indicator */}
      {voice.state === "recording" && (
        <div className="fixed bottom-16 left-0 right-0 bg-destructive/10 border-t border-destructive/30 px-4 py-2 flex items-center gap-3">
          <span className="w-2.5 h-2.5 rounded-full bg-destructive animate-pulse" />
          <span className="text-sm text-destructive font-semibold flex-1">
            Recording… {formatDur(voice.duration)}
          </span>
          <span className="text-xs text-muted-foreground">Release to stop</span>
        </div>
      )}

      {/* Recorded voice preview bar */}
      {voice.state === "recorded" && (
        <div className="fixed bottom-16 left-0 right-0 bg-accent/10 border-t border-accent/30 px-4 py-2 flex items-center gap-3">
          <span className="text-accent text-base">🎤</span>
          <span className="text-sm text-foreground flex-1 font-medium">
            Voice message — {formatDur(voice.duration)}
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="text-destructive hover:text-destructive text-xs"
            onClick={voice.reset}
            data-ocid="chat_thread.voice_discard_button"
          >
            Discard
          </Button>
          <Button
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full gap-1.5 text-xs"
            onClick={handleVoiceSend}
            disabled={isPending}
            data-ocid="chat_thread.voice_send_button"
          >
            <Send className="w-3 h-3" />
            Send
          </Button>
        </div>
      )}

      {/* Sticky bottom input bar */}
      <div
        className="fixed bottom-0 left-0 right-0 bg-card/95 border-t border-border px-3 py-3 flex items-center gap-2 header-blur"
        data-ocid="chat_thread.input_bar"
      >
        {/* Attach button + Media Picker */}
        <div className="relative">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10 shrink-0 w-9 h-9"
            onClick={() => setShowMediaPicker((v) => !v)}
            aria-label="Attach media"
            data-ocid="chat_thread.attach_button"
          >
            <Paperclip className="w-4.5 h-4.5" />
          </Button>
          {showMediaPicker && (
            <MediaPicker
              onSelect={(m) => {
                setPendingMedia(m);
                setShowMediaPicker(false);
              }}
              onClose={() => setShowMediaPicker(false)}
            />
          )}
        </div>

        {/* Camera button */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10 shrink-0 w-9 h-9"
          onClick={() => setShowCamera(true)}
          aria-label="Open camera"
          data-ocid="chat_thread.camera_button"
        >
          <Camera className="w-4.5 h-4.5" />
        </Button>

        {/* Text input */}
        <Input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={voice.state !== "idle" ? "Voice recording…" : "Message…"}
          className="flex-1 bg-background/80 border-input rounded-full px-4 text-sm min-w-0 h-9"
          disabled={isPending || voice.state === "recording"}
          autoComplete="off"
          data-ocid="chat_thread.message_input"
        />

        {/* Send or Voice button */}
        {text.trim() || pendingMedia ? (
          <Button
            type="button"
            size="icon"
            className="rounded-full bg-accent text-accent-foreground hover:bg-accent/90 transition-smooth shrink-0 w-9 h-9 disabled:opacity-40"
            onClick={handleSend}
            disabled={isPending}
            aria-label="Send message"
            data-ocid="chat_thread.send_button"
          >
            <Send className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            type="button"
            size="icon"
            variant="ghost"
            className={`rounded-full shrink-0 w-9 h-9 transition-smooth ${
              voice.state === "recording"
                ? "bg-destructive text-destructive-foreground"
                : voice.state === "recorded"
                  ? "bg-accent/20 text-accent"
                  : "text-muted-foreground hover:text-accent hover:bg-accent/10"
            }`}
            onMouseDown={() => {
              if (voice.state === "idle") void voice.startRecording();
            }}
            onMouseUp={() => {
              if (voice.state === "recording") voice.stopRecording();
            }}
            onTouchStart={() => {
              if (voice.state === "idle") void voice.startRecording();
            }}
            onTouchEnd={() => {
              if (voice.state === "recording") voice.stopRecording();
            }}
            aria-label={
              voice.state === "recording"
                ? "Stop recording"
                : "Hold to record voice message"
            }
            data-ocid="chat_thread.voice_button"
          >
            {voice.state === "recording" ? (
              <MicOff className="w-4 h-4" />
            ) : (
              <Mic className="w-4 h-4" />
            )}
          </Button>
        )}
      </div>

      {/* Camera overlay */}
      {showCamera && (
        <ChatCameraCapture
          onCapture={(m) => {
            setPendingMedia(m);
            setShowCamera(false);
          }}
          onClose={() => setShowCamera(false)}
        />
      )}
    </div>
  );
}

function formatDateLabel(ns: bigint): string {
  const ms = Number(ns / BigInt(1_000_000));
  const diff = Date.now() - ms;
  if (diff < 86_400_000) return "Today";
  if (diff < 172_800_000) return "Yesterday";
  return new Date(ms).toLocaleDateString([], {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}
