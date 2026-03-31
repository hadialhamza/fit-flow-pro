import axios from "axios";

// Base API URL from env, default to local server
const apiBase = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
// Ensure it always has /api/v1/ attached
const baseURL = apiBase.endsWith("/api/v1/") 
  ? apiBase 
  : apiBase.endsWith("/api/v1") 
    ? `${apiBase}/` 
    : `${apiBase}/api/v1/`;

// Creates a centralized Axios instance
const axiosInstance = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor for global error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);

export default axiosInstance;
