import axiosInstance from "@/lib/axios";

export const getNotifications = async () => {
    const response = await axiosInstance.get("notifications");
    return response.data.data;
};

export const markAsRead = async (notificationId) => {
    const response = await axiosInstance.patch(`notifications/${notificationId}/read`);
    return response.data;
};

export const markAllAsRead = async () => {
    const response = await axiosInstance.patch("notifications/read-all");
    return response.data;
};

export const deleteNotification = async (notificationId) => {
    const response = await axiosInstance.delete(`notifications/${notificationId}`);
    return response.data;
};
