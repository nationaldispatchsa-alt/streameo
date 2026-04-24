import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { useConversations } from "@/hooks/use-conversations";
import type { Conversation } from "@/types/chat";
import { Link } from "@tanstack/react-router";
import {
  Lock,
  MessageCircle,
  MessagesSquare,
  PenSquare,
  Search,
} from "lucide-react";
import { useState } from "react";

function ConversationRow({
  conversation,
  index,
}: { conversation: Conversation; index: number }) {
  const otherName =
    conversation.participantNames.find((n) => n !== "Me") ??
    conversation.participantNames[0] ??
    "Unknown";
  const avatar = conversation.participantAvatars?.[1];
  const initials = otherName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const isUnread = conversation.unreadCount > 0n;

  let preview = "No messages yet";
  if (conversation.lastMessage) {
    const { media, text } = conversation.lastMessage;
    if (media?.type === "audio") preview = "🎤 Voice message";
    else if (media?.type === "image") preview = "📷 Photo";
    else if (media?.type === "video") preview = "🎥 Video";
    else preview = text;
  }
  if (preview.length > 45) preview = `${preview.slice(0, 45)}…`;

  const ts = conversation.lastMessage
    ? formatTs(conversation.lastMessage.createdAt)
    : "";

  const avatarColors = [
    "bg-accent/20 border-accent/30 text-accent",
    "bg-primary/20 border-primary/30 text-primary",
    "bg-chart-2/20 border-chart-2/30 text-chart-2",
    "bg-chart-3/20 border-chart-3/30 text-chart-3",
  ];
  const colorClass = avatarColors[(index - 1) % avatarColors.length];

  return (
    <Link
      to="/chat/$conversationId"
      params={{ conversationId: conversation.id }}
      className={`chat-card flex items-center gap-3 cursor-pointer no-underline ${isUnread ? "chat-card-unread" : ""}`}
      data-ocid={`chat_list.item.${index}`}
    >
      {/* Avatar with online indicator */}
      <div className="relative shrink-0">
        <div
          className={`w-12 h-12 rounded-full border flex items-center justify-center overflow-hidden ${colorClass}`}
        >
          {avatar ? (
            <img
              src={avatar}
              alt={otherName}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-sm font-bold">{initials}</span>
          )}
        </div>
        {index <= 2 && (
          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-chart-3 border-2 border-card" />
        )}
      </div>

      {/* Body */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`text-sm font-semibold truncate ${isUnread ? "text-foreground" : "text-foreground/80"}`}
          >
            {otherName}
          </span>
          <span className="message-time shrink-0">{ts}</span>
        </div>
        <p
          className={`text-xs truncate mt-0.5 ${isUnread ? "text-foreground/85" : "text-muted-foreground"}`}
        >
          {conversation.lastMessage?.senderPrincipal === "me" && (
            <span className="text-accent/70 font-medium">You: </span>
          )}
          {preview}
        </p>
      </div>

      {/* Unread badge */}
      {isUnread && (
        <span className="w-5 h-5 rounded-full bg-accent flex items-center justify-center shrink-0">
          <span className="text-[10px] font-bold text-accent-foreground leading-none">
            {String(conversation.unreadCount)}
          </span>
        </span>
      )}
    </Link>
  );
}

function formatTs(ns: bigint): string {
  const ms = Number(ns / BigInt(1_000_000));
  const diff = Date.now() - ms;
  if (diff < 60_000) return "now";
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)}m`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)}h`;
  const days = Math.floor(diff / 86_400_000);
  if (days < 7) return `${days}d`;
  return new Date(ms).toLocaleDateString([], {
    month: "short",
    day: "numeric",
  });
}

export default function ChatList() {
  const { isAuthenticated, login, isLoading: authLoading } = useAuth();
  const { conversations, isLoading, totalUnread } = useConversations();
  const [search, setSearch] = useState("");

  const filtered = search.trim()
    ? conversations.filter((c) =>
        c.participantNames.some((n) =>
          n.toLowerCase().includes(search.toLowerCase()),
        ),
      )
    : conversations;

  const header = (
    <div className="h-14 flex items-center px-4 bg-card border-b border-border/60 gap-3">
      <div className="flex items-center gap-2 flex-1 min-w-0">
        <MessagesSquare className="w-5 h-5 text-accent shrink-0" />
        <h1 className="font-display font-bold text-xl text-foreground truncate">
          Messages
        </h1>
        {isAuthenticated && totalUnread > 0 && (
          <span
            className="text-[10px] font-bold text-accent-foreground bg-accent rounded-full px-2 py-0.5 accent-pulse shrink-0"
            data-ocid="chat_list.unread_badge"
          >
            {totalUnread}
          </span>
        )}
      </div>
      {isAuthenticated && (
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10 shrink-0"
          aria-label="New conversation"
          data-ocid="chat_list.new_chat_button"
        >
          <PenSquare className="w-5 h-5" />
        </Button>
      )}
    </div>
  );

  return (
    <Layout header={header}>
      <div className="max-w-lg mx-auto w-full pt-3 px-4 pb-4">
        {/* Auth gate */}
        {!authLoading && !isAuthenticated && (
          <div
            className="flex flex-col items-center justify-center py-20 gap-5 text-center"
            data-ocid="chat_list.auth_gate"
          >
            <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
              <Lock className="w-7 h-7 text-accent" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground text-lg">
                Sign in to chat
              </p>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                Connect with creators and continue conversations after signing
                in.
              </p>
            </div>
            <Button
              onClick={login}
              className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full px-6 transition-smooth"
              data-ocid="chat_list.login_button"
            >
              Sign in with Internet Identity
            </Button>
          </div>
        )}

        {/* Search bar */}
        {isAuthenticated && !isLoading && (
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations…"
              className="pl-9 bg-muted/40 border-input rounded-full text-sm"
              data-ocid="chat_list.search_input"
            />
          </div>
        )}

        {/* Loading skeleton */}
        {(authLoading || (isAuthenticated && isLoading)) && (
          <div className="space-y-3" data-ocid="chat_list.loading_state">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="chat-card flex items-center gap-3">
                <Skeleton className="w-12 h-12 rounded-full shrink-0" />
                <div className="flex-1 space-y-2 min-w-0">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-3.5 w-28" />
                    <Skeleton className="h-3 w-10" />
                  </div>
                  <Skeleton className="h-3 w-44" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty state */}
        {isAuthenticated && !isLoading && filtered.length === 0 && (
          <div
            className="flex flex-col items-center justify-center py-20 gap-4 text-center"
            data-ocid="chat_list.empty_state"
          >
            <div className="w-16 h-16 rounded-full bg-muted border border-border flex items-center justify-center">
              <MessageCircle className="w-7 h-7 text-muted-foreground/50" />
            </div>
            <div>
              <p className="font-display font-semibold text-foreground">
                {search ? "No results found" : "No conversations yet"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {search
                  ? `No chats match "${search}"`
                  : "Start a chat from any video to connect with a creator."}
              </p>
            </div>
          </div>
        )}

        {/* Conversation list */}
        {isAuthenticated && !isLoading && filtered.length > 0 && (
          <div className="space-y-2" data-ocid="chat_list.list">
            {filtered.map((conv, i) => (
              <ConversationRow
                key={conv.id}
                conversation={conv}
                index={i + 1}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
