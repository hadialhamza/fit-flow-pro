import axiosInstance from "@/lib/axios";

// ==============================
// Auth API Endpoints
// ==============================

// Fetch the currently authenticated user
export const fetchUser = async () => {
  const { data } = await axiosInstance.get("auth/me");
  return data.data;
};

// Log in user
export const loginUser = async (credentials) => {
  const { data } = await axiosInstance.post("auth/login", credentials);
  return data.data;
};

// Register a new user
export const registerUser = async (userData) => {
  const { data } = await axiosInstance.post("auth/register", userData);
  return data;
};

// Log out user
export const logoutUser = async () => {
  const { data } = await axiosInstance.post("auth/logout");
  return data;
};

// Forgot Password Request
export const forgotPassword = async (email) => {
  const { data } = await axiosInstance.post("auth/forgot-password", { email });
  return data;
};

// Reset Password Request
export const resetPassword = async (token, newPassword) => {
  // Pass newPassword as the body of the PUT request
  const { data } = await axiosInstance.put(`auth/reset-password/${token}`, {
    newPassword,
  });
  return data;
};

// Google Login
export const googleLogin = async (idToken) => {
  const { data } = await axiosInstance.post("auth/google", { idToken });
  return data.data;
};
