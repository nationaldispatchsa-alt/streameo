import { Button } from "@/components/ui/button";
import type { MessageMedia } from "@/types/chat";
import { Camera, FlipHorizontal, Send, Video, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

interface ChatCameraCaptureProps {
  onCapture: (media: MessageMedia) => void;
  onClose: () => void;
}

type CaptureMode = "photo" | "video";

export function ChatCameraCapture({
  onCapture,
  onClose,
}: ChatCameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [mode, setMode] = useState<CaptureMode>("photo");
  const [isRecording, setIsRecording] = useState(false);
  const [preview, setPreview] = useState<{
    url: string;
    type: "image" | "video";
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startCamera = useCallback(async () => {
    try {
      if (streamRef.current) {
        for (const track of streamRef.current.getTracks()) {
          track.stop();
        }
      }
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode },
        audio: true,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setError(null);
    } catch {
      setError("Unable to access camera. Check browser permissions.");
    }
  }, [facingMode]);

  useEffect(() => {
    void startCamera();
    return () => {
      if (streamRef.current) {
        for (const track of streamRef.current.getTracks()) {
          track.stop();
        }
      }
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startCamera]);

  const flipCamera = () =>
    setFacingMode((prev) => (prev === "user" ? "environment" : "user"));

  const capturePhoto = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    const url = canvas.toDataURL("image/jpeg", 0.9);
    setPreview({ url, type: "image" });
  };

  const startRecording = () => {
    const stream = streamRef.current;
    if (!stream) return;
    chunksRef.current = [];
    const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "video/webm" });
      setPreview({ url: URL.createObjectURL(blob), type: "video" });
    };
    recorder.start(100);
    recorderRef.current = recorder;
    setIsRecording(true);
    setRecordingTime(0);
    timerRef.current = setInterval(() => setRecordingTime((t) => t + 1), 1000);
  };

  const stopRecording = () => {
    recorderRef.current?.stop();
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleSend = () => {
    if (!preview) return;
    onCapture({ type: preview.type, url: preview.url });
    onClose();
  };

  const handleRetake = () => {
    if (preview?.url.startsWith("blob:")) URL.revokeObjectURL(preview.url);
    setPreview(null);
    void startCamera();
  };

  const formatDuration = (s: number) =>
    `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div
      className="fixed inset-0 z-[100] bg-background flex flex-col"
      data-ocid="chat_thread.camera_dialog"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-card/80 border-b border-border/50 header-blur">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="rounded-full text-muted-foreground hover:text-foreground"
          data-ocid="chat_thread.camera_close_button"
        >
          <X className="w-5 h-5" />
        </Button>
        <h2 className="font-display font-semibold text-foreground text-sm">
          Camera
        </h2>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={flipCamera}
          className="rounded-full text-muted-foreground hover:text-foreground"
          aria-label="Flip camera"
          data-ocid="chat_thread.camera_flip_button"
        >
          <FlipHorizontal className="w-5 h-5" />
        </Button>
      </div>

      {/* Viewfinder / Preview */}
      <div className="flex-1 relative bg-black flex items-center justify-center overflow-hidden">
        {error ? (
          <div className="text-center px-8">
            <p className="text-muted-foreground text-sm">{error}</p>
          </div>
        ) : preview ? (
          preview.type === "image" ? (
            <img
              src={preview.url}
              alt="Captured media"
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <video
              src={preview.url}
              controls
              autoPlay
              loop
              className="max-h-full max-w-full"
            >
              <track kind="captions" />
            </video>
          )
        ) : (
          <>
            <video
              ref={videoRef}
              muted
              playsInline
              className="w-full h-full object-cover"
              style={{
                transform: facingMode === "user" ? "scaleX(-1)" : "none",
              }}
            >
              <track kind="captions" />
            </video>
            {isRecording && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-destructive/80 rounded-full px-3 py-1.5">
                <span className="w-2 h-2 rounded-full bg-destructive-foreground animate-pulse" />
                <span className="text-destructive-foreground text-xs font-mono font-semibold">
                  {formatDuration(recordingTime)}
                </span>
              </div>
            )}
          </>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>

      {/* Controls */}
      <div className="bg-card/90 border-t border-border/50">
        {preview ? (
          <div className="flex items-center justify-center gap-6 py-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleRetake}
              className="rounded-full px-5 border-border/60 text-foreground"
              data-ocid="chat_thread.camera_retake_button"
            >
              Retake
            </Button>
            <Button
              type="button"
              onClick={handleSend}
              className="rounded-full px-6 bg-accent text-accent-foreground hover:bg-accent/90 gap-2"
              data-ocid="chat_thread.camera_send_button"
            >
              <Send className="w-4 h-4" />
              Send
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-4">
            <div className="flex gap-1 bg-muted/60 rounded-full p-1">
              {(["photo", "video"] as CaptureMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold capitalize transition-smooth ${
                    mode === m
                      ? "bg-accent text-accent-foreground"
                      : "text-muted-foreground"
                  }`}
                  data-ocid={`chat_thread.camera_mode_${m}`}
                >
                  {m}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={
                mode === "photo"
                  ? capturePhoto
                  : isRecording
                    ? stopRecording
                    : startRecording
              }
              className={`w-16 h-16 rounded-full border-4 flex items-center justify-center transition-smooth ${
                isRecording
                  ? "bg-destructive border-destructive/50 scale-95"
                  : "bg-foreground/10 border-foreground/30 hover:bg-foreground/20"
              }`}
              aria-label={
                mode === "photo"
                  ? "Take photo"
                  : isRecording
                    ? "Stop recording"
                    : "Start recording"
              }
              data-ocid="chat_thread.camera_capture_button"
            >
              {mode === "photo" ? (
                <Camera className="w-6 h-6 text-foreground" />
              ) : isRecording ? (
                <span className="w-5 h-5 rounded-sm bg-destructive-foreground" />
              ) : (
                <Video className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
