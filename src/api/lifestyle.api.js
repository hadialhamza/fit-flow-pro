import axiosInstance from "@/lib/axios";

/**
 * Fetch daily lifestyle data (hydration, sleep).
 * @param {string} date - Date string in YYYY-MM-DD format.
 */
export const getDailyLifestyle = async (date) => {
  const response = await axiosInstance.get(`/lifestyle/daily/${date}`);
  return response.data?.data;
};

/**
 * Update daily hydration.
 * @param {Object} data - { date, waterIntake }
 */
export const updateHydration = async (data) => {
  const response = await axiosInstance.post("/lifestyle/hydration", data);
  return response.data?.data;
};

/**
 * Update daily sleep.
 * @param {Object} data - { date, hours, quality }
 */
export const updateSleep = async (data) => {
  const response = await axiosInstance.post("/lifestyle/sleep", data);
  return response.data?.data;
};
