export type ConversationId = string;
export type MessageId = string;

export type MessageMediaType = "text" | "audio" | "image" | "video";

export interface MessageMedia {
  type: MessageMediaType;
  url: string;
  /** Duration in seconds for audio/video */
  duration?: number;
  /** Thumbnail for video media */
  thumbnailUrl?: string;
}

export interface Message {
  id: MessageId;
  conversationId: ConversationId;
  senderPrincipal: string;
  text: string;
  media?: MessageMedia;
  createdAt: bigint;
  isRead: boolean;
}

export interface Conversation {
  id: ConversationId;
  participantPrincipals: string[];
  participantNames: string[];
  participantAvatars?: string[];
  lastMessage?: Message;
  unreadCount: bigint;
  updatedAt: bigint;
  isGroup?: boolean;
  groupName?: string;
  groupAvatar?: string;
}

export interface SendMessageArgs {
  conversationId: ConversationId;
  text: string;
  media?: MessageMedia;
}

export interface MessagePage {
  messages: Message[];
  nextCursor?: string;
  hasMore: boolean;
}

export interface ConversationPage {
  conversations: Conversation[];
  nextCursor?: string;
  hasMore: boolean;
}
