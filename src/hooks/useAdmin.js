import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as adminApi from "@/api/admin.api";
import { customToast } from "@/components/ui/customToast";

/**
 * Hook to fetch stats for the admin dashboard.
 */
export const useAdminStats = () => {
    return useQuery({
        queryKey: ["adminStats"],
        queryFn: adminApi.getAdminStats,
        staleTime: 5 * 60 * 1000, // 5 minutes cache
    });
};

/**
 * Hook to fetch all users with pagination.
 * @param {number} page - The current page.
 * @param {number} limit - Number of users per page.
 */
export const useAllUsers = (page, limit) => {
    return useQuery({
        queryKey: ["allUsers", page, limit],
        queryFn: () => adminApi.getAllUsers(page, limit),
        placeholderData: (previousData) => previousData,
    });
};

/**
 * Hook to fetch all trainers with pagination.
 */
export const useAllTrainers = (page, limit) => {
    return useQuery({
        queryKey: ["allTrainers", page, limit],
        queryFn: () => adminApi.getAllTrainers(page, limit),
        placeholderData: (previousData) => previousData,
    });
};

/**
 * Hook to update a user's role.
 */
export const useUpdateUserRole = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ userId, role }) => adminApi.updateUserRole(userId, role),
        onSuccess: (data) => {
            queryClient.invalidateQueries(["allUsers"]);
            customToast.success(data.message || "User role updated successfully!");
        },
        onError: (error) => {
            customToast.error(error.response?.data?.message || "Failed to update user role.");
        }
    });
};
