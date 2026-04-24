export type UserId = string;

export interface UserProfile {
  id: UserId;
  principal: string;
  username: string;
  displayName: string;
  bio?: string;
  avatarUrl?: string;
  coverUrl?: string;
  followerCount: bigint;
  followingCount: bigint;
  videoCount: bigint;
  likeCount: bigint;
  email?: string;
  phone?: string;
  isVerified?: boolean;
  isFollowing?: boolean;
  createdAt: bigint;
}

export interface AuthCredentials {
  email?: string;
  phone?: string;
  password: string;
}

export interface SignUpArgs {
  username: string;
  displayName: string;
  email?: string;
  phone?: string;
  password: string;
}
