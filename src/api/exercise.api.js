import axiosInstance from "@/lib/axios";

/**
 * Fetch all exercises with optional filtering.
 * @param {Object} params - Query parameters (category, level, search)
 * @returns {Promise<Object>} - Substantive res.data containing response list.
 */
export const getAllExercises = async (params = {}) => {
  const response = await axiosInstance.get("/exercises", { params });
  return response.data?.data;
};

/**
 * Creates a new exercise. (Admin only)
 */
export const createExercise = async (exerciseData) => {
  const response = await axiosInstance.post("/exercises", exerciseData);
  return response.data?.data;
};

/**
 * Updates an existing exercise. (Admin only)
 */
export const updateExercise = async ({ id, ...updateData }) => {
  const response = await axiosInstance.put(`/exercises/${id}`, updateData);
  return response.data?.data;
};

/**
 * Deletes an exercise. (Admin only)
 */
export const deleteExercise = async (id) => {
  const response = await axiosInstance.delete(`/exercises/${id}`);
  return response.data;
};
