import axiosInstance from "@/lib/axios";

/**
 * Fetch all transformation stories.
 */
export const fetchStories = async () => {
    const { data } = await axiosInstance.get("/community/stories");
    return data.data;
};

/**
 * Create a new success story.
 */
export const createStory = async (storyData) => {
    const { data } = await axiosInstance.post("/community/stories", storyData);
    return data.data;
};

/**
 * React to a story (like or fire).
 */
export const reactToStory = async (storyId, type) => {
    const { data } = await axiosInstance.post(
        `/community/stories/${storyId}/react`,
        { type }
    );
    return data.data;
};
