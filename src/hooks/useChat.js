import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as chatApi from "../api/chat.api";

/**
 * Hook for chat contacts
 */
export const useChatContacts = () => {
  return useQuery({
    queryKey: ["chat", "contacts"],
    queryFn: chatApi.fetchChatContacts,
    staleTime: 30000, // 30 seconds
  });
};

/**
 * Hook for message history with polling
 */
export const useMessages = (recipientId) => {
  return useQuery({
    queryKey: ["chat", "history", recipientId],
    queryFn: () => chatApi.fetchMessageHistory(recipientId),
    enabled: !!recipientId,
    refetchInterval: 3000, // Poll every 3 seconds for active chat
    refetchOnWindowFocus: true,
  });
};

/**
 * Hook for sending messages
 */
export const useSendMessage = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: chatApi.sendMessage,
    onSuccess: (data) => {
      // Optimistically update the message history
      queryClient.invalidateQueries({ queryKey: ["chat", "history", data.recipientId.toString()] });
      queryClient.invalidateQueries({ queryKey: ["chat", "history", data.senderId.toString()] });
    }
  });
};

/**
 * Hook for unread count
 */
export const useUnreadCount = () => {
  return useQuery({
    queryKey: ["chat", "unread"],
    queryFn: chatApi.fetchUnreadCount,
    refetchInterval: 10000, // Every 10 seconds
  });
};
