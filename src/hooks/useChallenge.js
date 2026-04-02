import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as challengeApi from "@/api/challenge.api";
import { customToast } from "@/components/ui/customToast";

export const useChallenge = () => {
    const queryClient = useQueryClient();

    // Fetch all challenges
    const useGetAllChallenges = () => {
        return useQuery({
            queryKey: ["challenges"],
            queryFn: challengeApi.getAllChallenges,
            staleTime: 1000 * 60, // 1 minute
            refetchInterval: 120000, // 2 minutes
        });
    };

    // Create Challenge
    const useCreateChallenge = () => {
        return useMutation({
            mutationFn: challengeApi.createChallenge,
            onSuccess: () => {
                queryClient.invalidateQueries(["challenges"]);
                customToast.success("Success", "Challenge created successfully!");
            },
            onError: (error) => {
                customToast.error("Error", error?.response?.data?.message || "Failed to create challenge");
            },
        });
    };

    // Update Challenge
    const useUpdateChallenge = () => {
        return useMutation({
            mutationFn: challengeApi.updateChallenge,
            onSuccess: () => {
                queryClient.invalidateQueries(["challenges"]);
                customToast.success("Success", "Challenge updated successfully!");
            },
            onError: (error) => {
                customToast.error("Error", error?.response?.data?.message || "Failed to update challenge");
            },
        });
    };

    // Delete Challenge
    const useDeleteChallenge = () => {
        return useMutation({
            mutationFn: challengeApi.deleteChallenge,
            onSuccess: () => {
                queryClient.invalidateQueries(["challenges"]);
                customToast.success("Success", "Challenge deleted successfully!");
            },
            onError: (error) => {
                customToast.error("Error", error?.response?.data?.message || "Failed to delete challenge");
            },
        });
    };

    // Join Challenge
    const useJoinChallenge = () => {
        return useMutation({
            mutationFn: challengeApi.joinChallenge,
            onSuccess: () => {
                queryClient.invalidateQueries(["challenges-my"]);
                queryClient.invalidateQueries(["challenges"]);
                customToast.success("Success", "Successfully joined the challenge!");
            },
            onError: (error) => {
                customToast.error("Error", error?.response?.data?.message || "Failed to join challenge");
            },
        });
    };

    // Get My Challenges
    const useGetMyChallenges = () => {
        return useQuery({
            queryKey: ["challenges-my"],
            queryFn: challengeApi.getMyChallenges,
            staleTime: 0, // Always stale for current user's progress
            refetchInterval: 30000, // 30 seconds
            refetchOnWindowFocus: true,
        });
    };

    return {
        useGetAllChallenges,
        useCreateChallenge,
        useUpdateChallenge,
        useDeleteChallenge,
        useJoinChallenge,
        useGetMyChallenges,
    };
};
