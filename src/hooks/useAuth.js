import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "../lib/axios";

// 1. Fetch current user (Session query)
export const useUser = () => {
  return useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      try {
        const { data } = await axiosInstance.get("/auth/me");
        return data.data; // The actual user object from backend response
      } catch (error) {
        return null;
      }
    },
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
};

// 2. Login Mutation
export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (credentials) => {
      const { data } = await axiosInstance.post("/auth/login", credentials);
      return data.data;
    },
    onSuccess: (user) => {
      queryClient.setQueryData(["authUser"], user);
    },
  });
};

// 3. Register Mutation
export const useRegister = () => {
  return useMutation({
    mutationFn: async (userData) => {
      const { data } = await axiosInstance.post("/auth/register", userData);
      return data;
    },
  });
};

// 4. Logout Mutation
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await axiosInstance.post("/auth/logout");
    },
    onSuccess: () => {
      queryClient.setQueryData(["authUser"], null);
      queryClient.clear();
    },
  });
};
