import axiosInstance from "@/lib/axios";

/**
 * Fetch all challenges.
 */
export const getAllChallenges = async () => {
    const response = await axiosInstance.get("/challenges");
    return response.data?.data;
};

/**
 * Creates a new challenge. (Admin only)
 */
export const createChallenge = async (challengeData) => {
    const response = await axiosInstance.post("/challenges", challengeData);
    return response.data?.data;
};

/**
 * Updates an existing challenge. (Admin only)
 */
export const updateChallenge = async ({ id, ...updateData }) => {
    const response = await axiosInstance.put(`/challenges/${id}`, updateData);
    return response.data?.data;
};

/**
 * Deletes a challenge. (Admin only)
 */
export const deleteChallenge = async (id) => {
    const response = await axiosInstance.delete(`/challenges/${id}`);
    return response.data;
};

/**
 * User joins a challenge.
 */
export const joinChallenge = async (id) => {
    const response = await axiosInstance.post(`/challenges/${id}/join`);
    return response.data?.data;
};

/**
 * Get user's participated challenges.
 */
export const getMyChallenges = async () => {
    const response = await axiosInstance.get("/challenges/my");
    return response.data?.data;
};
