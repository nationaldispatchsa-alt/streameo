import type { Video, VideoFeedPage, VideoId } from "@/types/video";
import { useCallback, useState } from "react";

// ---------------------------------------------------------------------------
// Mock sample data — realistic videos using public MP4 sources
// ---------------------------------------------------------------------------
const SAMPLE_VIDEOS: Video[] = [
  {
    id: 1n,
    creatorName: "Alex Rivera",
    caption:
      "When the city streets hit different at golden hour 🌆 #urban #cinematic #streetphotography",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnailUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
    likeCount: 23700n,
    commentCount: 412n,
    shareCount: 1800n,
    audioMeta: {
      soundName: "Golden Hour",
      artistName: "JVKE",
      audioUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      spotifyUrl: "https://open.spotify.com/track/6JV2eLoeFFClLb2biOZQhA",
    },
  },
  {
    id: 2n,
    creatorName: "Maya Chen",
    caption:
      "3 minutes of pure forest ASMR — no talking, just nature 🌿 #asmr #nature #calm",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    thumbnailUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ElephantsDream.jpg",
    likeCount: 54200n,
    commentCount: 872n,
    shareCount: 6100n,
  },
  {
    id: 3n,
    creatorName: "Jordan Blaze",
    caption:
      "POV: you just learned the easiest trick in skateboarding 🛹 #skate #fyp #tricks",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnailUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerBlazes.jpg",
    likeCount: 98100n,
    commentCount: 2340n,
    shareCount: 12400n,
    audioMeta: {
      soundName: "Kickflip Season",
      artistName: "Pharrell Williams",
      audioUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    },
  },
  {
    id: 4n,
    creatorName: "Sam Torres",
    caption:
      "The joys of learning something new every single day 📚 #learning #growth #motivation",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    thumbnailUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerEscapes.jpg",
    likeCount: 15600n,
    commentCount: 290n,
    shareCount: 870n,
  },
  {
    id: 5n,
    creatorName: "Zoe Park",
    caption:
      "That satisfying moment when it all clicks together ✨ #oddlysatisfying #art #process",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    thumbnailUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerFun.jpg",
    likeCount: 76300n,
    commentCount: 1150n,
    shareCount: 4200n,
    audioMeta: {
      soundName: "Midnight Bloom (Original Sound)",
      audioUrl:
        "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
      spotifyUrl: "https://open.spotify.com/track/3n3Ppam7vgaVa1iaRUIOKE",
    },
  },
  {
    id: 6n,
    creatorName: "Kai Nakamura",
    caption:
      "Underground music you've never heard — volume UP 🎵 #music #underground #vibes",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    thumbnailUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerJoyrides.jpg",
    likeCount: 41800n,
    commentCount: 630n,
    shareCount: 2900n,
  },
  {
    id: 7n,
    creatorName: "Riley Shaw",
    caption:
      "Night sky time-lapse from the mountains — 12hrs in 60s 🌌 #astronomy #timelapse #space",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    thumbnailUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/ForBiggerMeltdowns.jpg",
    likeCount: 119000n,
    commentCount: 3280n,
    shareCount: 22000n,
  },
];

function mockGetVideoFeed(
  cursor: VideoId | null,
  limit: number,
): VideoFeedPage {
  const start =
    cursor !== null ? SAMPLE_VIDEOS.findIndex((v) => v.id === cursor) + 1 : 0;
  const slice = SAMPLE_VIDEOS.slice(start, start + limit);
  const last = slice[slice.length - 1];
  return {
    videos: slice,
    nextCursor: last && start + limit < SAMPLE_VIDEOS.length ? [last.id] : [],
    hasMore: start + limit < SAMPLE_VIDEOS.length,
  };
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------
interface UseVideoFeedReturn {
  videos: Video[];
  isLoading: boolean;
  fetchNextPage: () => void;
  hasMore: boolean;
  likeVideo: (videoId: VideoId) => void;
  likedIds: Set<string>;
  savedIds: Set<string>;
  saveVideo: (videoId: VideoId) => void;
  localLikeCounts: Map<string, bigint>;
  /** Grid mode: 1 = fullscreen, 2-4 = grid */
  gridMode: 1 | 2 | 4;
  setGridMode: (mode: 1 | 2 | 4) => void;
}

export function useVideoFeed(): UseVideoFeedReturn {
  const [videos, setVideos] = useState<Video[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cursor, setCursor] = useState<VideoId | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [localLikeCounts, setLocalLikeCounts] = useState<Map<string, bigint>>(
    new Map(),
  );
  const [gridMode, setGridMode] = useState<1 | 2 | 4>(1);

  // Initial load
  useState(() => {
    const page = mockGetVideoFeed(null, 5);
    setVideos(page.videos);
    setCursor(page.nextCursor.length ? page.nextCursor[0] : null);
    setHasMore(page.hasMore);
    setIsLoading(false);
  });

  const fetchNextPage = useCallback(() => {
    if (!hasMore || cursor === null) return;
    const page = mockGetVideoFeed(cursor, 3);
    setVideos((prev) => [...prev, ...page.videos]);
    setCursor(page.nextCursor.length ? page.nextCursor[0] : null);
    setHasMore(page.hasMore);
  }, [cursor, hasMore]);

  const likeVideo = useCallback(
    (videoId: VideoId) => {
      const key = String(videoId);
      setLikedIds((prev) => {
        const next = new Set(prev);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        return next;
      });
      setLocalLikeCounts((prev) => {
        const next = new Map(prev);
        const base = videos.find((v) => v.id === videoId)?.likeCount ?? 0n;
        const isCurrentlyLiked = likedIds.has(key);
        next.set(key, isCurrentlyLiked ? base : base + 1n);
        return next;
      });
    },
    [videos, likedIds],
  );

  const saveVideo = useCallback((videoId: VideoId) => {
    const key = String(videoId);
    setSavedIds((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  return {
    videos,
    isLoading,
    fetchNextPage,
    hasMore,
    likeVideo,
    likedIds,
    savedIds,
    saveVideo,
    localLikeCounts,
    gridMode,
    setGridMode,
  };
}
