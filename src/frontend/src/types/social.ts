export type PageId = string;
export type GroupId = string;
export type PostId = string;

export interface SocialPost {
  id: PostId;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  content: string;
  imageUrl?: string;
  videoUrl?: string;
  likeCount: bigint;
  commentCount: bigint;
  shareCount: bigint;
  createdAt: bigint;
  isLiked?: boolean;
}

export interface StreameoPage {
  id: PageId;
  name: string;
  description: string;
  coverUrl?: string;
  avatarUrl?: string;
  followerCount: bigint;
  category: string;
  createdAt: bigint;
  isFollowing?: boolean;
  posts?: SocialPost[];
}

export interface Group {
  id: GroupId;
  name: string;
  description: string;
  coverUrl?: string;
  avatarUrl?: string;
  memberCount: bigint;
  category: string;
  privacy: "public" | "private";
  createdAt: bigint;
  isMember?: boolean;
  posts?: SocialPost[];
}

export interface Comment {
  id: string;
  postId: PostId;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  text: string;
  audioUrl?: string;
  likeCount: bigint;
  createdAt: bigint;
}
