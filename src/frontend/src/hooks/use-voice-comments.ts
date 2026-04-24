import type { VideoId } from "@/types/video";
import { useCallback, useRef, useState } from "react";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export interface VoiceComment {
  id: string;
  videoId: string;
  creatorName: string;
  audioUrl: string;
  duration: number; // seconds
  createdAt: number; // timestamp ms
}

type RecordingState = "idle" | "recording" | "processing";

// ---------------------------------------------------------------------------
// Mock data — pre-seeded voice comments per video
// ---------------------------------------------------------------------------
const MOCK_VOICE_COMMENTS: VoiceComment[] = [
  {
    id: "vc-1",
    videoId: "1",
    creatorName: "Priya K.",
    audioUrl: "",
    duration: 8,
    createdAt: Date.now() - 3600000,
  },
  {
    id: "vc-2",
    videoId: "1",
    creatorName: "Marcus W.",
    audioUrl: "",
    duration: 12,
    createdAt: Date.now() - 1800000,
  },
  {
    id: "vc-3",
    videoId: "2",
    creatorName: "Sasha T.",
    audioUrl: "",
    duration: 5,
    createdAt: Date.now() - 900000,
  },
  {
    id: "vc-4",
    videoId: "3",
    creatorName: "Liam B.",
    audioUrl: "",
    duration: 15,
    createdAt: Date.now() - 7200000,
  },
  {
    id: "vc-5",
    videoId: "3",
    creatorName: "Chloe D.",
    audioUrl: "",
    duration: 7,
    createdAt: Date.now() - 600000,
  },
];

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
interface UseVoiceCommentsReturn {
  comments: VoiceComment[];
  recordingState: RecordingState;
  recordingSeconds: number;
  waveformData: number[];
  startRecording: () => Promise<void>;
  stopRecording: () => void;
  cancelRecording: () => void;
  deleteComment: (commentId: string) => void;
}

export function useVoiceComments(videoId: VideoId): UseVoiceCommentsReturn {
  const videoIdStr = String(videoId);
  const [comments, setComments] = useState<VoiceComment[]>(() =>
    MOCK_VOICE_COMMENTS.filter((c) => c.videoId === videoIdStr),
  );
  const [recordingState, setRecordingState] = useState<RecordingState>("idle");
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [waveformData, setWaveformData] = useState<number[]>(
    Array.from({ length: 32 }, () => 4),
  );

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const waveformTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (waveformTimerRef.current) clearInterval(waveformTimerRef.current);
    timerRef.current = null;
    waveformTimerRef.current = null;
  }, []);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const recorder = new MediaRecorder(stream, { mimeType: "audio/webm" });
      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.start(100);
      setRecordingState("recording");
      setRecordingSeconds(0);

      // Tick seconds
      timerRef.current = setInterval(() => {
        setRecordingSeconds((s) => s + 1);
      }, 1000);

      // Animate waveform
      waveformTimerRef.current = setInterval(() => {
        setWaveformData(
          Array.from({ length: 32 }, () => Math.floor(Math.random() * 28) + 4),
        );
      }, 100);
    } catch {
      // Microphone permission denied — show idle mock waveform
      setRecordingState("idle");
    }
  }, []);

  const stopRecording = useCallback(() => {
    const recorder = mediaRecorderRef.current;
    if (!recorder) return;
    clearTimers();
    setRecordingState("processing");

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      const audioUrl = URL.createObjectURL(blob);
      const duration = recordingSeconds || 3;

      const newComment: VoiceComment = {
        id: `vc-${Date.now()}`,
        videoId: videoIdStr,
        creatorName: "You",
        audioUrl,
        duration,
        createdAt: Date.now(),
      };

      setComments((prev) => [newComment, ...prev]);
      setRecordingState("idle");
      setWaveformData(Array.from({ length: 32 }, () => 4));
      setRecordingSeconds(0);
    };

    recorder.stop();
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) track.stop();
    }
  }, [clearTimers, recordingSeconds, videoIdStr]);

  const cancelRecording = useCallback(() => {
    clearTimers();
    mediaRecorderRef.current?.stop();
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) track.stop();
    }
    setRecordingState("idle");
    setWaveformData(Array.from({ length: 32 }, () => 4));
    setRecordingSeconds(0);
    chunksRef.current = [];
  }, [clearTimers]);

  const deleteComment = useCallback((commentId: string) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
  }, []);

  return {
    comments,
    recordingState,
    recordingSeconds,
    waveformData,
    startRecording,
    stopRecording,
    cancelRecording,
    deleteComment,
  };
}
