import axiosInstance from "@/lib/axios";

/**
 * Fetch all exercises with optional filtering.
 * @param {Object} params - Query parameters (category, level, search)
 * @returns {Promise<Object>} - Substantive res.data containing response list.
 */
export const getAllExercises = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const endpoint = `/exercises${query ? `?${query}` : ""}`;
  const response = await axiosInstance.get(endpoint);
  return response.data?.data;
};
