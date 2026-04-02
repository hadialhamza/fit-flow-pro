import axiosInstance from "@/lib/axios";

/**
 * Fetch overall admin dashboard statistics.
 */
export const getAdminStats = async () => {
    const response = await axiosInstance.get("admin/dashboard-stats");
    return response.data.data;
};

/**
 * Fetch a paginated list of all users.
 * @param {number} page - The current page.
 * @param {number} limit - Number of users per page.
 */
export const getAllUsers = async (page = 1, limit = 10) => {
    const response = await axiosInstance.get(`admin/users?page=${page}&limit=${limit}`);
    return response.data.data;
};

/**
 * Fetch a paginated list of all trainers.
 */
export const getAllTrainers = async (page = 1, limit = 10) => {
    const response = await axiosInstance.get(`admin/trainers?page=${page}&limit=${limit}`);
    return response.data.data;
};

/**
 * Update a user's role by admin.
 * @param {string} userId - ID of the user to update.
 * @param {string} role - New role for the user.
 */
export const updateUserRole = async (userId, role) => {
    const response = await axiosInstance.patch(`admin/users/${userId}`, { role });
    return response.data.data;
};
