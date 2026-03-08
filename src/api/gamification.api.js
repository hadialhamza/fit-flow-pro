import axiosInstance from "@/lib/axios";

/**
 * Fetch the user's gamification progress including points, streak, and badges.
 * @returns {Promise<Object>} The progression data object.
 */
export const getUserProgress = async () => {
  const response = await axiosInstance.get("/gamification/progress");
  return response.data?.data;
};

export const getLeaderboard = async () => {
  const response = await axiosInstance.get("/gamification/leaderboard");
  return response.data?.data;
};
