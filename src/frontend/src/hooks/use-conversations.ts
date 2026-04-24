import { mockBackend } from "@/mocks/backend";
import type {
  Conversation,
  ConversationId,
  ConversationPage,
} from "@/types/chat";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const POLL_INTERVAL_MS = 8_000;

/**
 * Fetches all conversations, polling every 8s.
 * Returns derived `totalUnread` count for the header badge.
 */
export function useConversations() {
  const result = useQuery<ConversationPage>({
    queryKey: ["conversations"],
    queryFn: () => mockBackend.getConversations(null, BigInt(30)),
    refetchInterval: POLL_INTERVAL_MS,
    refetchIntervalInBackground: false,
    staleTime: 0,
  });

  const conversations: Conversation[] = result.data?.conversations ?? [];
  const totalUnread = conversations.reduce(
    (sum, c) => sum + Number(c.unreadCount),
    0,
  );

  return { ...result, conversations, totalUnread };
}

/**
 * Returns participant name for a conversation by ID.
 */
export function useConversationName(conversationId: ConversationId): string {
  const { conversations } = useConversations();
  const conv = conversations.find((c) => c.id === conversationId);
  if (!conv) return conversationId;
  return (
    conv.participantNames.find((n) => n !== "Me") ??
    conv.participantNames[0] ??
    conversationId
  );
}

/**
 * Marks all messages in a conversation as read and updates the cache.
 */
export function useMarkConversationRead() {
  const queryClient = useQueryClient();

  return useMutation<void, Error, ConversationId>({
    mutationFn: (conversationId) =>
      mockBackend.markConversationRead(conversationId),
    onSuccess: (_data, conversationId) => {
      queryClient.setQueryData<ConversationPage>(["conversations"], (old) => {
        if (!old) return old;
        return {
          ...old,
          conversations: old.conversations.map((c) =>
            c.id === conversationId ? { ...c, unreadCount: BigInt(0) } : c,
          ),
        };
      });
    },
  });
}
