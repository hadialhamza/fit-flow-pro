import axiosInstance from "@/lib/axios";

// ============================================
// OLD APIs - Meal Library System
// ============================================

/**
 * Create a custom meal in the meal library.
 * @param {Object} mealData - { name, calories, protein, carbs, fat, category }
 */
export const createMeal = async (mealData) => {
  const response = await axiosInstance.post("/nutrition/meals", mealData);
  return response.data?.data;
};

/**
 * Get meals from the meal library.
 * @param {Object} params - { category, search, page, limit }
 */
export const getMeals = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const endpoint = `/nutrition/meals${query ? `?${query}` : ""}`;
  const response = await axiosInstance.get(endpoint);
  return response.data?.data;
};

/**
 * Log a meal from the meal library.
 * @param {Object} logData - { mealId, quantity, date }
 */
export const logMealFromLibrary = async (logData) => {
  const response = await axiosInstance.post("/nutrition/log", logData);
  return response.data?.data;
};

/**
 * Get daily nutrition summary (old version).
 * @param {string} date - Date in string format YYYY-MM-DD
 */
export const getDailySummary = async (date) => {
  const response = await axiosInstance.get(`/nutrition/summary?date=${date}`);
  return response.data?.data;
};

// ============================================
// NEW APIs - Direct Meal Logging
// ============================================

/**
 * Log a new meal directly (without library).
 * @param {Object} mealData - Data containing name, mealType, calories, protein, carbs, fats, date
 */
export const logMealDirect = async (mealData) => {
  const response = await axiosInstance.post("/nutrition/log-direct", mealData);
  return response.data;
};

/**
 * Fetch daily nutrition breakdown and logged meals (new version).
 * @param {string} date - Date in string format YYYY-MM-DD
 */
export const getDailyNutrition = async (date) => {
  const response = await axiosInstance.get(`/nutrition/daily/${date}`);
  return response.data?.data;
};

/**
 * Delete a specific logged meal.
 * @param {string} mealId - The ID of the meal to delete.
 */
export const deleteMeal = async (mealId) => {
  const response = await axiosInstance.delete(`/nutrition/${mealId}`);
  return response.data;
};
