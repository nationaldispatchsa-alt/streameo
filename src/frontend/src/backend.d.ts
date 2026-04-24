import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Video {
    id: VideoId;
    isLiked: boolean;
    isSaved: boolean;
    likeCount: bigint;
    voiceCommentCount: bigint;
    thumbnailUrl: string;
    creatorId: Principal;
    audioMeta?: AudioMeta;
    creatorName: string;
    shareCount: bigint;
    caption: string;
    commentCount: bigint;
    videoUrl: string;
    saveCount: bigint;
}
export interface GroupMemberPage {
    hasMore: boolean;
    members: Array<GroupMember>;
    nextCursor?: Principal;
}
export type Timestamp = bigint;
export interface Sound {
    id: SoundId;
    videoCount: bigint;
    soundName: string;
    spotifyUrl?: string;
    audioUrl: string;
    creatorPrincipal: Principal;
    artistName: string;
}
export interface GroupListPage {
    hasMore: boolean;
    groups: Array<Group>;
    nextCursor?: GroupId;
}
export interface SaveResult {
    isSaved: boolean;
    saveCount: bigint;
    videoId: VideoId;
}
export interface PagePostPage {
    hasMore: boolean;
    posts: Array<PagePost>;
    nextCursor?: bigint;
}
export interface CreateGroupPostArgs {
    content: string;
    imageUrl?: string;
    groupId: GroupId;
    videoUrl?: string;
}
export interface SendMessageArgs {
    content: string;
    toPrincipal: Principal;
    attachment?: MessageAttachment;
}
export interface CreatePageArgs {
    coverImageUrl?: string;
    name: string;
    description: string;
    isPublic: boolean;
}
export interface Group {
    id: GroupId;
    coverImageUrl?: string;
    name: string;
    createdAt: Timestamp;
    memberCount: bigint;
    description: string;
    creatorPrincipal: Principal;
    isPublic: boolean;
}
export interface VoiceCommentPage {
    hasMore: boolean;
    comments: Array<VoiceComment>;
    nextCursor?: bigint;
}
export interface CreateGroupArgs {
    coverImageUrl?: string;
    name: string;
    description: string;
    isPublic: boolean;
}
export interface AddVoiceCommentArgs {
    audioUrl: string;
    durationSeconds: bigint;
    videoId: VideoId;
}
export type GroupId = bigint;
export interface UpdateProfileArgs {
    bio?: string;
    displayName?: string;
    email?: string;
    avatarUrl?: string;
    phone?: string;
}
export interface ConversationPage {
    hasMore: boolean;
    conversations: Array<Conversation>;
    nextBeforeUpdatedAt?: bigint;
}
export type ConversationId = string;
export interface Page {
    id: PageId;
    coverImageUrl?: string;
    ownerPrincipal: Principal;
    name: string;
    createdAt: Timestamp;
    description: string;
    followerCount: bigint;
    isPublic: boolean;
}
export interface UserPage {
    hasMore: boolean;
    users: Array<UserProfile>;
    nextCursor?: UserId;
}
export interface FollowResult {
    userId: UserId;
    isFollowing: boolean;
    followerCount: bigint;
}
export interface Conversation {
    id: ConversationId;
    participants: Array<Principal>;
    lastMessage?: Message;
    updatedAt: bigint;
    unreadCount: bigint;
}
export type VideoId = bigint;
export interface AddVideoWithAudioArgs {
    thumbnailUrl: string;
    soundName?: string;
    spotifyUrl?: string;
    audioUrl?: string;
    creatorName: string;
    caption: string;
    artistName?: string;
    videoUrl: string;
}
export interface LikeResult {
    isLiked: boolean;
    likeCount: bigint;
    videoId: VideoId;
}
export type SoundId = bigint;
export interface VoiceComment {
    id: bigint;
    createdAt: bigint;
    audioUrl: string;
    durationSeconds: bigint;
    authorPrincipal: Principal;
}
export interface GroupMember {
    userId: Principal;
    joinedAt: Timestamp;
    role: GroupRole;
}
export interface GroupPostPage {
    hasMore: boolean;
    posts: Array<GroupPost>;
    nextCursor?: bigint;
}
export interface AudioMeta {
    soundName: string;
    spotifyUrl?: string;
    audioUrl?: string;
    artistName?: string;
}
export interface GetMessagesArgs {
    beforeMessageId?: MessageId;
    limit: bigint;
    conversationId: ConversationId;
}
export interface GetConversationsArgs {
    limit: bigint;
    beforeUpdatedAt?: bigint;
}
export type UserId = Principal;
export interface CreatePagePostArgs {
    content: string;
    imageUrl?: string;
    videoUrl?: string;
    pageId: PageId;
}
export interface VideoFeedPage {
    hasMore: boolean;
    videos: Array<Video>;
    nextCursor?: VideoId;
}
export type MessageId = bigint;
export interface GroupPost {
    id: bigint;
    likeCount: bigint;
    content: string;
    createdAt: Timestamp;
    imageUrl?: string;
    groupId: GroupId;
    videoUrl?: string;
    authorPrincipal: Principal;
}
export type MessageAttachment = {
    __kind__: "audioUrl";
    audioUrl: string;
} | {
    __kind__: "imageUrl";
    imageUrl: string;
} | {
    __kind__: "videoUrl";
    videoUrl: string;
};
export interface Message {
    id: MessageId;
    content: string;
    read: boolean;
    toPrincipal: Principal;
    fromPrincipal: Principal;
    timestamp: bigint;
    attachment?: MessageAttachment;
}
export interface PagePost {
    id: bigint;
    likeCount: bigint;
    content: string;
    createdAt: Timestamp;
    imageUrl?: string;
    videoUrl?: string;
    pageId: PageId;
    authorPrincipal: Principal;
}
export interface MessagePage {
    hasMore: boolean;
    messages: Array<Message>;
    nextBeforeMessageId?: MessageId;
}
export interface JoinGroupResult {
    memberCount: bigint;
    isMember: boolean;
    groupId: GroupId;
}
export type PageId = bigint;
export interface PageListPage {
    hasMore: boolean;
    pages: Array<Page>;
    nextCursor?: PageId;
}
export interface UserProfile {
    id: UserId;
    bio: string;
    displayName: string;
    createdAt: Timestamp;
    email?: string;
    avatarUrl?: string;
    followerCount: bigint;
    followingCount: bigint;
    phone?: string;
}
export enum GroupRole {
    member = "member",
    creator = "creator",
    moderator = "moderator"
}
export interface backendInterface {
    addSound(soundName: string, artistName: string, audioUrl: string, spotifyUrl: string | null): Promise<Sound>;
    addVideo(creatorName: string, caption: string, videoUrl: string, thumbnailUrl: string, audioMeta: AudioMeta | null): Promise<Video>;
    addVideoWithAudio(args: AddVideoWithAudioArgs): Promise<Video>;
    addVoiceComment(args: AddVoiceCommentArgs): Promise<VoiceComment | null>;
    createGroup(args: CreateGroupArgs): Promise<Group>;
    createPage(args: CreatePageArgs): Promise<Page>;
    followPage(pageId: PageId): Promise<boolean>;
    getConversations(args: GetConversationsArgs): Promise<ConversationPage>;
    getFollowers(userId: UserId, cursor: UserId | null, limit: bigint): Promise<UserPage>;
    getFollowing(userId: UserId, cursor: UserId | null, limit: bigint): Promise<UserPage>;
    getGroup(groupId: GroupId): Promise<Group | null>;
    getGroupMembers(groupId: GroupId, cursor: Principal | null, limit: bigint): Promise<GroupMemberPage>;
    getGroupPosts(groupId: GroupId, cursor: bigint | null, limit: bigint): Promise<GroupPostPage>;
    getGroups(cursor: GroupId | null, limit: bigint): Promise<GroupListPage>;
    getMessages(args: GetMessagesArgs): Promise<MessagePage>;
    getMyProfile(): Promise<UserProfile>;
    getPage(pageId: PageId): Promise<Page | null>;
    getPagePosts(pageId: PageId, cursor: bigint | null, limit: bigint): Promise<PagePostPage>;
    getPages(cursor: PageId | null, limit: bigint): Promise<PageListPage>;
    getSavedVideos(cursor: VideoId | null, limit: bigint): Promise<VideoFeedPage>;
    getSound(id: SoundId): Promise<Sound | null>;
    getUnreadCount(): Promise<bigint>;
    getUserProfile(userId: UserId): Promise<UserProfile | null>;
    getVideo(videoId: VideoId): Promise<Video | null>;
    getVideoFeed(cursor: VideoId | null, limit: bigint): Promise<VideoFeedPage>;
    getVoiceComments(videoId: VideoId, cursor: bigint | null, limit: bigint): Promise<VoiceCommentPage>;
    joinGroup(groupId: GroupId): Promise<JoinGroupResult>;
    leaveGroup(groupId: GroupId): Promise<JoinGroupResult>;
    markConversationRead(conversationId: ConversationId): Promise<void>;
    postToGroup(args: CreateGroupPostArgs): Promise<GroupPost>;
    postToPage(args: CreatePagePostArgs): Promise<PagePost>;
    sendMessage(args: SendMessageArgs): Promise<Message>;
    toggleFollow(targetId: UserId): Promise<FollowResult>;
    toggleLike(videoId: VideoId): Promise<LikeResult | null>;
    toggleSave(videoId: VideoId): Promise<SaveResult | null>;
    updateProfile(args: UpdateProfileArgs): Promise<UserProfile>;
}
