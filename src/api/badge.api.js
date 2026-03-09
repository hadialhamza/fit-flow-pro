import axiosInstance from "@/lib/axios";

export const getAllBadges = async () => {
    const response = await axiosInstance.get("/badges");
    return response.data.data;
};

export const createBadge = async (badgeData) => {
    const response = await axiosInstance.post("/badges", badgeData);
    return response.data.data;
};

export const updateBadge = async ({ id, ...badgeData }) => {
    const response = await axiosInstance.put(`/badges/${id}`, badgeData);
    return response.data.data;
};

export const deleteBadge = async (id) => {
    const response = await axiosInstance.delete(`/badges/${id}`);
    return response.data;
};
