import axiosInstance from "@/lib/axios";

export const fetchChatContacts = async () => {
  const response = await axiosInstance.get("chat/contacts");
  return response.data;
};

export const fetchMessageHistory = async (recipientId, limit = 50, skip = 0) => {
  const response = await axiosInstance.get(`chat/history/${recipientId}`, {
    params: { limit, skip }
  });
  return response.data;
};

export const sendMessage = async (messageData) => {
  const response = await axiosInstance.post("chat", messageData);
  return response.data;
};

export const fetchUnreadCount = async () => {
  const response = await axiosInstance.get("chat/unread");
  return response.data;
};
