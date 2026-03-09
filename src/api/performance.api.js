import api from "@/lib/axios";

/**
 * Get weekly performance report
 */
export const getWeeklyReport = async () => {
  const response = await api.get("/performance/weekly");
  return response.data;
};

/**
 * Get monthly performance report
 */
export const getMonthlyReport = async () => {
  const response = await api.get("/performance/monthly");
  return response.data;
};

/**
 * Get exercise breakdown
 * @param {string} period - 'weekly' or 'monthly'
 */
export const getExerciseBreakdown = async (period = "weekly") => {
  const response = await api.get(`/performance/exercises?period=${period}`);
  return response.data;
};
