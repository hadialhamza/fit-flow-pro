import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as communityApi from "@/api/community.api";

export const useCommunity = () => {
    const queryClient = useQueryClient();

    const useStories = () => {
        return useQuery({
            queryKey: ["community", "stories"],
            queryFn: communityApi.fetchStories,
        });
    };

    const useCreateStory = () => {
        return useMutation({
            mutationFn: (storyData) => communityApi.createStory(storyData),
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ["community", "stories"] });
            },
        });
    };

    const useReactToStory = () => {
        return useMutation({
            mutationFn: ({ storyId, type }) => communityApi.reactToStory(storyId, type),
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ["community", "stories"] });
            },
        });
    };

    return {
        useStories,
        useCreateStory,
        useReactToStory,
    };
};
