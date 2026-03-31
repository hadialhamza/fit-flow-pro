import axiosInstance from "@/lib/axios";

/**
 * Get trainer dashboard overview
 */
export const getTrainerOverview = async () => {
  const response = await axiosInstance.get("trainer/overview");
  return response.data.data;
};

/**
 * Get all clients for trainer
 */
export const getTrainerClients = async () => {
  const response = await axiosInstance.get("trainer/clients");
  return response.data.data;
};

/**
 * Get single client details
 * @param {string} clientId - Client ID
 */
export const getClientDetails = async (clientId) => {
  const response = await axiosInstance.get(`trainer/clients/${clientId}`);
  return response.data.data;
};

/**
 * Get trainer schedule
 * @param {Object} params - { startDate, endDate }
 */
export const getTrainerSchedule = async (params = {}) => {
  const query = new URLSearchParams(params).toString();
  const endpoint = `trainer/schedule${query ? `?${query}` : ""}`;
  const response = await axiosInstance.get(endpoint);
  return response.data.data;
};
