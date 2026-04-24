export type VideoId = bigint;

export interface Video {
  id: VideoId;
  creatorName: string;
  caption: string;
  videoUrl: string;
  thumbnailUrl: string;
  likeCount: bigint;
  commentCount: bigint;
  shareCount: bigint;
  audioMeta?: AudioMeta;
}

export interface VideoFeedPage {
  videos: Video[];
  nextCursor: [] | [VideoId];
  hasMore: boolean;
}

export interface LikeResult {
  videoId: VideoId;
  likeCount: bigint;
  isLiked: boolean;
}

export interface AudioMeta {
  soundName: string;
  artistName?: string;
  audioUrl?: string;
  spotifyUrl?: string;
}

export interface Sound {
  id: string;
  name: string;
  artistName?: string;
  audioUrl: string;
  spotifyUrl?: string;
  usageCount: bigint;
  createdAt: bigint;
}
