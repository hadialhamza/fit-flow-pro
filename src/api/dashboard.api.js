import axiosInstance from "../lib/axios";

export const getDashboardSummary = async (dateStr) => {
  const response = await axiosInstance.get(`/dashboard/summary?date=${dateStr || ''}`);
  return response.data.data;
};
