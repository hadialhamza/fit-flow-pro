import axiosInstance from "@/lib/axios";

/** Fetch individual user stories by ID */
export const fetchUserStories = async (userId) => {
    const { data } = await axiosInstance.get(`/community/stories/user/${userId}`);
    return data.data;
};

/** Fetch all stories */
export const fetchStories = async () => {
    const { data } = await axiosInstance.get("/community/stories");
    return data.data;
};

/** Create a new story */
export const createStory = async (storyData) => {
    const { data } = await axiosInstance.post("/community/stories", storyData);
    return data.data;
};

/** Update story (owner only) */
export const updateStory = async ({ storyId, ...storyData }) => {
    const { data } = await axiosInstance.put(`/community/stories/${storyId}`, storyData);
    return data.data;
};

/** Delete story (owner only) */
export const deleteStory = async (storyId) => {
    const { data } = await axiosInstance.delete(`/community/stories/${storyId}`);
    return data;
};

/** Toggle a reaction on a story */
export const reactToStory = async (storyId, type) => {
    const { data } = await axiosInstance.post(`/community/stories/${storyId}/react`, { type });
    return data.data;
};

/** Add a comment to a story */
export const addComment = async ({ storyId, text }) => {
    const { data } = await axiosInstance.post(`/community/stories/${storyId}/comments`, { text });
    return data.data;
};

/** Delete a comment (comment owner or story owner) */
export const deleteComment = async ({ storyId, commentId }) => {
    const { data } = await axiosInstance.delete(
        `/community/stories/${storyId}/comments/${commentId}`
    );
    return data.data;
};

/** Add a reply to a comment */
export const addReply = async ({ storyId, commentId, text }) => {
    const { data } = await axiosInstance.post(
        `/community/stories/${storyId}/comments/${commentId}/replies`,
        { text }
    );
    return data.data;
};

/** Delete a reply */
export const deleteReply = async ({ storyId, commentId, replyId }) => {
    const { data } = await axiosInstance.delete(
        `/community/stories/${storyId}/comments/${commentId}/replies/${replyId}`
    );
    return data.data;
};
