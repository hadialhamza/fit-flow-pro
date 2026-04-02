import axiosInstance from "@/lib/axios";

// Update user metrics during onboarding
export const updateUserMetrics = async (metricsData) => {
  const response = await axiosInstance.patch("users/onboarding", metricsData);
  return response.data.data;
};

// Set fitness goal for user
export const setFitnessGoal = async (goalData) => {
  const response = await axiosInstance.patch("users/goal-setting", goalData);
  return response.data.data;
};

// Update user profile
export const updateUserProfile = async (profileData) => {
  const response = await axiosInstance.patch("users/profile", profileData);
  return response.data.data;
};
// Fetch full profile with aggregated stats
export const fetchFullProfile = async () => {
  const response = await axiosInstance.get("users/profile-full");
  return response.data.data;
};

// Log daily weight
export const logWeight = async (data) => {
  const response = await axiosInstance.post("users/weight-log", data);
  return response.data.data;
};

// Fetch goal progress and weight trend
export const fetchGoalProgress = async () => {
  const response = await axiosInstance.get("users/goal-progress");
  return response.data.data; // data can be null if no goal
};

/**
 * Get all trainers
 */
export const getTrainers = async () => {
  const response = await axiosInstance.get("users/trainers");
  return response.data.data;
};

/**
 * Join a trainer program
 */
export const joinTrainer = async (trainerId) => {
  const response = await axiosInstance.post("users/join-trainer", { trainerId });
  return response.data.data;
};
