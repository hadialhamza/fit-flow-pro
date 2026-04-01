import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  fetchUser,
  loginUser,
  registerUser,
  logoutUser,
  forgotPassword,
  resetPassword,
  googleLogin,
} from "@/api/auth.api.js";

// 1. Fetch current user (Session query)
export const useUser = () => {
  return useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      try {
        return await fetchUser();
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
      return await loginUser(credentials);
    },
    onSuccess: (user) => {
      queryClient.setQueryData(["authUser"], user);
    },
  });
};

// 2.1 Google Login Mutation
export const useGoogleLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (idToken) => {
      return await googleLogin(idToken);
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
      return await registerUser(userData);
    },
  });
};

// 4. Logout Mutation
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      await logoutUser();
    },
    onSuccess: () => {
      // Clear frontend cookies used by proxy.js
      document.cookie = "is_authenticated=; path=/; max-age=0";
      document.cookie = "user_role=; path=/; max-age=0";
      document.cookie = "is_profile_complete=; path=/; max-age=0";
      
      queryClient.setQueryData(["authUser"], null);
      queryClient.clear();
    },
  });
};

// 5. Forgot Password Mutation
export const useForgotPassword = () => {
  return useMutation({
    mutationFn: async (email) => {
      return await forgotPassword(email);
    },
  });
};

// 6. Reset Password Mutation
export const useResetPassword = () => {
  return useMutation({
    mutationFn: async ({ token, newPassword }) => {
      return await resetPassword(token, newPassword);
    },
  });
};

// 7. Update User Metrics (Onboarding)
export const useUpdateMetrics = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (metricsData) => {
      // Import dynamically to avoid circular dependencies
      const { updateUserMetrics } = await import("@/api/user.api.js");
      return await updateUserMetrics(metricsData);
    },
    onSuccess: () => {
      // Invalidate the authUser query
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });
};

// 8. Update User Profile
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profileData) => {
      const { updateUserProfile } = await import("@/api/user.api.js");
      return await updateUserProfile(profileData);
    },
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(["authUser"], updatedUser);
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });
};
// 9. Get Full Profile with Stats
export const useFullProfile = () => {
  return useQuery({
    queryKey: ["userFullProfile"],
    queryFn: async () => {
      const { fetchFullProfile } = await import("@/api/user.api.js");
      return await fetchFullProfile();
    },
    staleTime: 2 * 60 * 1000,
  });
};

/**
 * Phase 6: Hook to get all trainers
 */
export const useTrainers = () => {
  return useQuery({
    queryKey: ["trainers"],
    queryFn: async () => {
      const { getTrainers } = await import("@/api/user.api.js");
      return await getTrainers();
    },
    staleTime: 10 * 60 * 1000,
  });
};

/**
 * Phase 6: Hook to join a trainer program
 */
export const useJoinTrainer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (trainerId) => {
      const { joinTrainer } = await import("@/api/user.api.js");
      return await joinTrainer(trainerId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });
};
