import axiosInstance from "@/lib/axios";

/**
 * Log a new workout.
 * @param {Object} workoutData - Data containing exerciseName, sets, reps, duration, calories.
 */
export const logWorkout = async (workoutData) => {
  const response = await axiosInstance.post("/workouts", workoutData);
  return response.data;
};

/**
 * Fetch today's workouts.
 */
export const getTodayWorkouts = async () => {
  const response = await axiosInstance.get("/workouts/today");
  return response.data;
};

/**
 * Fetch user's workout history.
 */
export const getWorkoutHistory = async () => {
  const response = await axiosInstance.get("/workouts/history");
  return response.data;
};

/**
 * Fetch user's weekly workout summary.
 */
export const getWeeklySummary = async () => {
  const response = await axiosInstance.get("/workouts/summary");
  return response.data;
};

/**
 * Delete a specific workout.
 * @param {string} workoutId - The ID of the workout to delete.
 */
export const deleteWorkout = async (workoutId) => {
  const response = await axiosInstance.delete(`/workouts/${workoutId}`);
  return response.data;
};
