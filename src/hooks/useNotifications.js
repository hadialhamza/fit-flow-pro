import { useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as notificationApi from "@/api/notification.api";
import { useSocket } from "@/components/providers/SocketProvider";

export const useNotifications = () => {
    const queryClient = useQueryClient();
    const { socket } = useSocket();

    const notificationsQuery = useQuery({
        queryKey: ["notifications"],
        queryFn: notificationApi.getNotifications,
        // No more polling needed thanks to Socket.io
    });

    useEffect(() => {
        if (!socket) return;

        const handleNewNotification = (notification) => {
            console.log("🔔 New real-time notification receiver:", notification);
            // Invalidate the query to fetch the latest list (or we could manually update the cache)
            queryClient.invalidateQueries(["notifications"]);
        };

        socket.on("new-notification", handleNewNotification);

        return () => {
            socket.off("new-notification", handleNewNotification);
        };
    }, [socket, queryClient]);

    const markReadMutation = useMutation({
        mutationFn: notificationApi.markAsRead,
        onSuccess: () => {
            queryClient.invalidateQueries(["notifications"]);
        },
    });

    const markAllReadMutation = useMutation({
        mutationFn: notificationApi.markAllAsRead,
        onSuccess: () => {
            queryClient.invalidateQueries(["notifications"]);
        },
    });

    return {
        notifications: notificationsQuery.data || [],
        isLoading: notificationsQuery.isLoading,
        unreadCount: (notificationsQuery.data || []).filter(n => !n.isRead).length,
        markAsRead: markReadMutation.mutate,
        markAllRead: markAllReadMutation.mutate,
    };
};
