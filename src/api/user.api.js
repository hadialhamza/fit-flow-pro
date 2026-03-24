import axiosInstance from "@/lib/axios";

// Update user metrics during onboarding
export const updateUserMetrics = async (metricsData) => {
  const response = await axiosInstance.patch("/users/onboarding", metricsData);
  return response.data.data;
};

// Set fitness goal for user
export const setFitnessGoal = async (goalData) => {
  const response = await axiosInstance.patch("/users/goal-setting", goalData);
  return response.data.data;
};

// Update user profile
export const updateUserProfile = async (profileData) => {
  const response = await axiosInstance.patch("/users/profile", profileData);
  return response.data.data;
};
// Fetch full profile with aggregated stats
export const fetchFullProfile = async () => {
  const response = await axiosInstance.get("/users/profile-full");
  return response.data.data;
};
