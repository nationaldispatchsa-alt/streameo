import type {
  Conversation,
  ConversationId,
  ConversationPage,
  Message,
  MessageMedia,
  MessagePage,
} from "@/types/chat";
import type { LikeResult, Sound, Video, VideoFeedPage } from "@/types/video";
import type { Group, StreameoPage, SocialPost } from "@/types/social";
import type { UserProfile } from "@/types/user";

// ── Video sample data ────────────────────────────────────────────────────────

const sampleVideos: Video[] = [
  {
    id: BigInt(1),
    likeCount: BigInt(1_400_000),
    thumbnailUrl: "https://picsum.photos/seed/stv1/400/700",
    creatorName: "Sarah J. Vibes",
    shareCount: BigInt(109_000),
    caption: "Vibe Check 💜 #dailyvlog #vibes #streameo",
    commentCount: BigInt(25_600),
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    audioMeta: {
      soundName: "Midnight Drive",
      artistName: "Kai Nakamura",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
      spotifyUrl: "https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh",
    },
  },
  {
    id: BigInt(2),
    likeCount: BigInt(540_000),
    thumbnailUrl: "https://picsum.photos/seed/stv2/400/700",
    creatorName: "Liam Chen",
    shareCount: BigInt(28_800),
    caption: "Morning vibes — pure energy 🔥 #Streameo",
    commentCount: BigInt(10_400),
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
    audioMeta: {
      soundName: "Golden Hour",
      artistName: "Luna West",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    },
  },
  {
    id: BigInt(3),
    likeCount: BigInt(289_000),
    thumbnailUrl: "https://picsum.photos/seed/stv3/400/700",
    creatorName: "Alex Rivera",
    shareCount: BigInt(9_700),
    caption: "Streets never sleep 🏙️ #urban #streetlife",
    commentCount: BigInt(5_600),
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    audioMeta: {
      soundName: "City Nights",
      artistName: "Blaze K",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
      spotifyUrl: "https://open.spotify.com/track/7ouMYWpwJ422jRcDASZB7P",
    },
  },
  {
    id: BigInt(4),
    likeCount: BigInt(178_000),
    thumbnailUrl: "https://picsum.photos/seed/stv4/400/700",
    creatorName: "Chloe B.",
    shareCount: BigInt(7_200),
    caption: "Cook with me tonight! 🍜 #food #cooking #viral",
    commentCount: BigInt(3_400),
    videoUrl: "https://www.w3schools.com/html/movie.mp4",
  },
  {
    id: BigInt(5),
    likeCount: BigInt(92_000),
    thumbnailUrl: "https://picsum.photos/seed/stv5/400/700",
    creatorName: "Jordan Blaze",
    shareCount: BigInt(4_100),
    caption: "Dance challenge — try this! 🕺 #dance #challenge #fyp",
    commentCount: BigInt(2_100),
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    audioMeta: {
      soundName: "Dance Fever",
      artistName: "Neon Pulse",
      audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
      spotifyUrl: "https://open.spotify.com/track/2takcwOaAZWiXM",
    },
  },
];

// ── Conversation + message sample data ───────────────────────────────────────

const now = BigInt(Date.now()) * BigInt(1_000_000);

const sampleMessages: Record<ConversationId, Message[]> = {
  "conv-1": [
    {
      id: "msg-1",
      conversationId: "conv-1",
      senderPrincipal: "other-1",
      text: "Hey! That vlog was 🔥! How's the café? 😀",
      createdAt: now - BigInt(3_600_000_000_000),
      isRead: true,
    },
    {
      id: "msg-2",
      conversationId: "conv-1",
      senderPrincipal: "me",
      text: "Haha thanks! It's lovely. Super busy though!",
      createdAt: now - BigInt(3_500_000_000_000),
      isRead: true,
    },
    {
      id: "msg-3",
      conversationId: "conv-1",
      senderPrincipal: "other-1",
      text: "Collab sometime? I've got a new track dropping",
      createdAt: now - BigInt(600_000_000_000),
      isRead: false,
    },
  ],
  "conv-2": [
    {
      id: "msg-4",
      conversationId: "conv-2",
      senderPrincipal: "other-2",
      text: "Hey!",
      createdAt: now - BigInt(86_400_000_000_000),
      isRead: true,
    },
    {
      id: "msg-5",
      conversationId: "conv-2",
      senderPrincipal: "other-2",
      text: "What?",
      createdAt: now - BigInt(3_000_000_000_000),
      isRead: false,
    },
  ],
  "conv-3": [
    {
      id: "msg-6",
      conversationId: "conv-3",
      senderPrincipal: "other-3",
      text: "What to do about it!",
      createdAt: now - BigInt(7_200_000_000_000),
      isRead: false,
    },
  ],
  "conv-4": [
    {
      id: "msg-7",
      conversationId: "conv-4",
      senderPrincipal: "other-4",
      text: "Haha, any new clients?",
      createdAt: now - BigInt(43_200_000_000_000),
      isRead: false,
    },
  ],
};

const sampleConversations: Conversation[] = [
  {
    id: "conv-1",
    participantPrincipals: ["me", "other-1"],
    participantNames: ["Me", "Sarah Jones"],
    participantAvatars: [
      "https://picsum.photos/seed/av1/60/60",
      "https://picsum.photos/seed/av2/60/60",
    ],
    lastMessage: sampleMessages["conv-1"][2],
    unreadCount: BigInt(1),
    updatedAt: now - BigInt(600_000_000_000),
  },
  {
    id: "conv-2",
    participantPrincipals: ["me", "other-2"],
    participantNames: ["Me", "Liam Chen"],
    participantAvatars: [
      "https://picsum.photos/seed/av1/60/60",
      "https://picsum.photos/seed/av3/60/60",
    ],
    lastMessage: sampleMessages["conv-2"][1],
    unreadCount: BigInt(1),
    updatedAt: now - BigInt(3_000_000_000_000),
  },
  {
    id: "conv-3",
    participantPrincipals: ["me", "other-3"],
    participantNames: ["Me", "Alex R."],
    participantAvatars: [
      "https://picsum.photos/seed/av1/60/60",
      "https://picsum.photos/seed/av4/60/60",
    ],
    lastMessage: sampleMessages["conv-3"][0],
    unreadCount: BigInt(3),
    updatedAt: now - BigInt(7_200_000_000_000),
  },
  {
    id: "conv-4",
    participantPrincipals: ["me", "other-4"],
    participantNames: ["Me", "Liam Jones"],
    participantAvatars: [
      "https://picsum.photos/seed/av1/60/60",
      "https://picsum.photos/seed/av5/60/60",
    ],
    lastMessage: sampleMessages["conv-4"][0],
    unreadCount: BigInt(2),
    updatedAt: now - BigInt(43_200_000_000_000),
  },
];

// ── Sound sample data ────────────────────────────────────────────────────────

const sampleSounds: Sound[] = [
  {
    id: "sound-1",
    name: "Midnight Drive",
    artistName: "Kai Nakamura",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    spotifyUrl: "https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh",
    usageCount: BigInt(3_200),
    createdAt: now - BigInt(604_800_000_000_000),
  },
  {
    id: "sound-2",
    name: "Golden Hour",
    artistName: "Luna West",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    usageCount: BigInt(1_800),
    createdAt: now - BigInt(1_209_600_000_000_000),
  },
];

// ── Group sample data ────────────────────────────────────────────────────────

export const sampleGroups: Group[] = [
  {
    id: "group-1",
    name: "Creators United",
    description: "A community for video creators to share tips, tricks, and collab opportunities.",
    coverUrl: "https://picsum.photos/seed/grp1/800/300",
    avatarUrl: "https://picsum.photos/seed/grpav1/100/100",
    memberCount: BigInt(12_400),
    category: "Creator",
    privacy: "public",
    createdAt: now - BigInt(30 * 86_400_000_000_000),
    isMember: true,
    posts: [
      {
        id: "gp-1",
        authorId: "user-1",
        authorName: "Sarah Jones",
        authorAvatar: "https://picsum.photos/seed/av2/60/60",
        content: "Just hit 100K followers! Thanks everyone for the support 🎉",
        likeCount: BigInt(342),
        commentCount: BigInt(87),
        shareCount: BigInt(12),
        createdAt: now - BigInt(3_600_000_000_000),
      },
      {
        id: "gp-2",
        authorId: "user-2",
        authorName: "Liam Chen",
        authorAvatar: "https://picsum.photos/seed/av3/60/60",
        content: "New tutorial drop: how I edit my reels in under 30 mins 🎬",
        imageUrl: "https://picsum.photos/seed/post1/400/300",
        likeCount: BigInt(215),
        commentCount: BigInt(43),
        shareCount: BigInt(9),
        createdAt: now - BigInt(7_200_000_000_000),
      },
    ],
  },
  {
    id: "group-2",
    name: "Street Photography",
    description: "Share your street photography and urban captures with the community.",
    coverUrl: "https://picsum.photos/seed/grp2/800/300",
    avatarUrl: "https://picsum.photos/seed/grpav2/100/100",
    memberCount: BigInt(8_700),
    category: "Photography",
    privacy: "public",
    createdAt: now - BigInt(60 * 86_400_000_000_000),
    isMember: false,
  },
  {
    id: "group-3",
    name: "Foodies & Recipes",
    description: "Cook together, share recipes, and discover new cuisines from around the world.",
    coverUrl: "https://picsum.photos/seed/grp3/800/300",
    avatarUrl: "https://picsum.photos/seed/grpav3/100/100",
    memberCount: BigInt(5_300),
    category: "Food",
    privacy: "public",
    createdAt: now - BigInt(90 * 86_400_000_000_000),
    isMember: true,
  },
];

// ── Pages sample data ────────────────────────────────────────────────────────

export const samplePages: StreameoPage[] = [
  {
    id: "page-1",
    name: "Streameo Originals",
    description: "Exclusive original content from top creators on Streameo.",
    coverUrl: "https://picsum.photos/seed/pg1/800/300",
    avatarUrl: "https://picsum.photos/seed/pgav1/100/100",
    followerCount: BigInt(280_000),
    category: "Entertainment",
    createdAt: now - BigInt(30 * 86_400_000_000_000),
    isFollowing: true,
    posts: [
      {
        id: "pp-1",
        authorId: "page-1",
        authorName: "Streameo Originals",
        authorAvatar: "https://picsum.photos/seed/pgav1/100/100",
        content: "New series drops this Friday 🎬 Who's excited?",
        imageUrl: "https://picsum.photos/seed/pagepost1/400/300",
        likeCount: BigInt(4_200),
        commentCount: BigInt(310),
        shareCount: BigInt(850),
        createdAt: now - BigInt(3_600_000_000_000),
      },
    ],
  },
  {
    id: "page-2",
    name: "Dance & Beats",
    description: "Your home for viral dances, choreo tutorials, and beat drops.",
    coverUrl: "https://picsum.photos/seed/pg2/800/300",
    avatarUrl: "https://picsum.photos/seed/pgav2/100/100",
    followerCount: BigInt(142_000),
    category: "Dance",
    createdAt: now - BigInt(60 * 86_400_000_000_000),
    isFollowing: false,
  },
  {
    id: "page-3",
    name: "Travel & Explore",
    description: "Breathtaking destinations, travel hacks, and global adventures.",
    coverUrl: "https://picsum.photos/seed/pg3/800/300",
    avatarUrl: "https://picsum.photos/seed/pgav3/100/100",
    followerCount: BigInt(98_000),
    category: "Travel",
    createdAt: now - BigInt(45 * 86_400_000_000_000),
    isFollowing: true,
  },
];

// ── User profile sample data ─────────────────────────────────────────────────

export const sampleProfiles: UserProfile[] = [
  {
    id: "user-me",
    principal: "me",
    username: "sarahj_vibes",
    displayName: "Sarah J. Vibes",
    bio: "Content creator | Lifestyle & travel ✈️ DMs open for collabs 💜",
    avatarUrl: "https://picsum.photos/seed/av2/200/200",
    coverUrl: "https://picsum.photos/seed/profilecover/800/300",
    followerCount: BigInt(284_000),
    followingCount: BigInt(512),
    videoCount: BigInt(87),
    likeCount: BigInt(3_400_000),
    email: "sarah@example.com",
    isVerified: true,
    createdAt: now - BigInt(180 * 86_400_000_000_000),
  },
];

// ── Mock counter ─────────────────────────────────────────────────────────────

let msgIdCounter = 100;

// ── Extended backend interface ───────────────────────────────────────────────

interface ExtendedBackend {
  addVideo(creatorName: string, caption: string, videoUrl: string, thumbnailUrl: string): Promise<Video>;
  getVideo(videoId: bigint): Promise<Video | null>;
  getVideoFeed(cursor: bigint | null, limit: bigint): Promise<VideoFeedPage>;
  toggleLike(videoId: bigint): Promise<LikeResult | null>;
  sendMessage(conversationId: ConversationId, text: string, media?: MessageMedia): Promise<Message>;
  getMessages(conversationId: ConversationId, cursor: string | null, limit: bigint): Promise<MessagePage>;
  getConversations(cursor: string | null, limit: bigint): Promise<ConversationPage>;
  markConversationRead(conversationId: ConversationId): Promise<void>;
  getUnreadCount(): Promise<bigint>;
  addSound(name: string, artistName: string, audioUrl: string, spotifyUrl: string): Promise<Sound>;
  addVideoWithAudio(
    creatorName: string,
    caption: string,
    videoUrl: string,
    thumbnailUrl: string,
    soundId: string,
  ): Promise<Video>;
  getSocialPost(postId: string): Promise<SocialPost | null>;
  getGroups(): Promise<Group[]>;
  getPages(): Promise<StreameoPage[]>;
  getUserProfile(userId: string): Promise<UserProfile | null>;
}

export const mockBackend: ExtendedBackend = {
  addVideo: async (creatorName, caption, videoUrl, thumbnailUrl) => ({
    id: BigInt(99),
    likeCount: BigInt(0),
    thumbnailUrl,
    creatorName,
    shareCount: BigInt(0),
    caption,
    commentCount: BigInt(0),
    videoUrl,
  }),

  getVideo: async (videoId) => sampleVideos.find((v) => v.id === videoId) ?? null,

  getVideoFeed: async (_cursor, _limit): Promise<VideoFeedPage> => ({
    hasMore: false,
    videos: sampleVideos,
    nextCursor: [],
  }),

  toggleLike: async (videoId) => ({
    isLiked: true,
    likeCount: BigInt(1_400_001),
    videoId,
  }),

  sendMessage: async (conversationId, text, media) => {
    const msg: Message = {
      id: `msg-${++msgIdCounter}`,
      conversationId,
      senderPrincipal: "me",
      text,
      media,
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      isRead: true,
    };
    if (!sampleMessages[conversationId]) sampleMessages[conversationId] = [];
    sampleMessages[conversationId].push(msg);
    const conv = sampleConversations.find((c) => c.id === conversationId);
    if (conv) { conv.lastMessage = msg; conv.updatedAt = msg.createdAt; }
    return msg;
  },

  getMessages: async (conversationId, _cursor, _limit) => {
    const messages = sampleMessages[conversationId] ?? [];
    return { messages, hasMore: false };
  },

  getConversations: async (_cursor, _limit) => ({
    conversations: [...sampleConversations].sort((a, b) => Number(b.updatedAt - a.updatedAt)),
    hasMore: false,
  }),

  markConversationRead: async (conversationId) => {
    const conv = sampleConversations.find((c) => c.id === conversationId);
    if (conv) conv.unreadCount = BigInt(0);
    (sampleMessages[conversationId] ?? []).forEach((m) => { m.isRead = true; });
  },

  getUnreadCount: async () =>
    sampleConversations.reduce((sum, c) => sum + c.unreadCount, BigInt(0)),

  addSound: async (name, artistName, audioUrl, spotifyUrl) => {
    const sound: Sound = {
      id: `sound-${sampleSounds.length + 1}`,
      name,
      artistName,
      audioUrl,
      spotifyUrl,
      usageCount: BigInt(0),
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
    };
    sampleSounds.push(sound);
    return sound;
  },

  addVideoWithAudio: async (creatorName, caption, videoUrl, thumbnailUrl) => ({
    id: BigInt(Date.now()),
    likeCount: BigInt(0),
    thumbnailUrl,
    creatorName,
    shareCount: BigInt(0),
    caption,
    commentCount: BigInt(0),
    videoUrl,
  }),

  getSocialPost: async (postId) => {
    for (const group of sampleGroups) {
      const found = group.posts?.find((p) => p.id === postId);
      if (found) return found;
    }
    for (const page of samplePages) {
      const found = page.posts?.find((p) => p.id === postId);
      if (found) return found;
    }
    return null;
  },

  getGroups: async () => sampleGroups,

  getPages: async () => samplePages,

  getUserProfile: async (userId) =>
    sampleProfiles.find((u) => u.id === userId || u.principal === userId) ?? null,
};
