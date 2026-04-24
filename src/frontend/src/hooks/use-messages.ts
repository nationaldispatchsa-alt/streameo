import { mockBackend } from "@/mocks/backend";
import type {
  ConversationId,
  Message,
  MessageMedia,
  MessagePage,
  SendMessageArgs,
} from "@/types/chat";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const POLL_INTERVAL_MS = 5_000;

/**
 * Fetches all messages for a given conversation, polling every 5s.
 */
export function useMessages(conversationId: ConversationId | null) {
  return useQuery<MessagePage>({
    queryKey: ["messages", conversationId],
    queryFn: async () => {
      if (!conversationId) return { messages: [], hasMore: false };
      return mockBackend.getMessages(conversationId, null, BigInt(50));
    },
    enabled: !!conversationId,
    refetchInterval: POLL_INTERVAL_MS,
    refetchIntervalInBackground: false,
    staleTime: 0,
  });
}

/**
 * Sends a message (text and/or media) with optimistic update.
 * Message appears immediately before the backend confirms, then cache is synced.
 */
export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation<Message, Error, SendMessageArgs>({
    mutationFn: async ({ conversationId, text, media }: SendMessageArgs) =>
      mockBackend.sendMessage(
        conversationId,
        text,
        media as MessageMedia | undefined,
      ),

    onMutate: async ({ conversationId, text, media }) => {
      await queryClient.cancelQueries({
        queryKey: ["messages", conversationId],
      });

      const previousMessages = queryClient.getQueryData<MessagePage>([
        "messages",
        conversationId,
      ]);

      const optimisticMsg: Message = {
        id: `optimistic-${Date.now()}`,
        conversationId,
        senderPrincipal: "me",
        text,
        media: media as MessageMedia | undefined,
        createdAt: BigInt(Date.now()) * BigInt(1_000_000),
        isRead: true,
      };

      queryClient.setQueryData<MessagePage>(
        ["messages", conversationId],
        (old) => {
          if (!old) return { messages: [optimisticMsg], hasMore: false };
          return { ...old, messages: [...old.messages, optimisticMsg] };
        },
      );

      return { previousMessages, conversationId };
    },

    onError: (_err, { conversationId }, context) => {
      const ctx = context as
        | { previousMessages?: MessagePage; conversationId: ConversationId }
        | undefined;
      if (ctx?.previousMessages) {
        queryClient.setQueryData(
          ["messages", conversationId],
          ctx.previousMessages,
        );
      }
    },

    onSettled: (_data, _err, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["messages", variables.conversationId],
      });
      void queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}
