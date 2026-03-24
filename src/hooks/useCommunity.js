import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as communityApi from "@/api/community.api";

export const useCommunity = () => {
    const queryClient = useQueryClient();

    const invalidateStories = () =>
        queryClient.invalidateQueries({ queryKey: ["community", "stories"] });

    /** Fetch individual user stories */
    const useUserStories = (userId) =>
        useQuery({
            queryKey: ["community", "stories", "user", userId],
            queryFn: () => communityApi.fetchUserStories(userId),
            enabled: !!userId,
        });

    /** Fetch all stories */
    const useStories = () =>
        useQuery({
            queryKey: ["community", "stories"],
            queryFn: communityApi.fetchStories,
        });

    /** Create a new story */
    const useCreateStory = () =>
        useMutation({
            mutationFn: communityApi.createStory,
            onSuccess: invalidateStories,
        });

    /** Update a story (owner only) */
    const useUpdateStory = () =>
        useMutation({
            mutationFn: communityApi.updateStory,
            onSuccess: invalidateStories,
        });

    /** Delete a story (owner only) */
    const useDeleteStory = () =>
        useMutation({
            mutationFn: communityApi.deleteStory,
            onSuccess: invalidateStories,
        });

    /** Toggle reaction */
    const useReactToStory = () =>
        useMutation({
            mutationFn: ({ storyId, type }) => communityApi.reactToStory(storyId, type),
            onSuccess: invalidateStories,
        });

    /** Add a comment */
    const useAddComment = () =>
        useMutation({
            mutationFn: communityApi.addComment,
            onSuccess: invalidateStories,
        });

    /** Delete a comment */
    const useDeleteComment = () =>
        useMutation({
            mutationFn: communityApi.deleteComment,
            onSuccess: invalidateStories,
        });

    /** Add a reply to a comment */
    const useAddReply = () =>
        useMutation({
            mutationFn: communityApi.addReply,
            onSuccess: invalidateStories,
        });

    /** Delete a reply */
    const useDeleteReply = () =>
        useMutation({
            mutationFn: communityApi.deleteReply,
            onSuccess: invalidateStories,
        });

    return {
        useUserStories,
        useStories,
        useCreateStory,
        useUpdateStory,
        useDeleteStory,
        useReactToStory,
        useAddComment,
        useDeleteComment,
        useAddReply,
        useDeleteReply,
    };
};
