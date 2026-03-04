import axiosInstance from "@/lib/axios";

/**
 * Log a new meal.
 * @param {Object} mealData - Data containing name, mealType, calories, protein, carbs, fats, date
 */
export const logMeal = async (mealData) => {
  const response = await axiosInstance.post("/nutrition/log", mealData);
  return response.data;
};

/**
 * Fetch daily nutrition breakdown and logged meals.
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
