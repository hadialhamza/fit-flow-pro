import axiosInstance from "@/lib/axios";

export const getPlatformStats = async () => {
    const response = await axiosInstance.get("/analytics/platform-stats");
    return response.data.data;
};

export const getGrowthData = async () => {
    const response = await axiosInstance.get("/analytics/growth-data");
    return response.data.data;
};

export const getWorkoutTrends = async () => {
    const response = await axiosInstance.get("/analytics/workout-trends");
    return response.data.data;
};

export const exportReport = async (type) => {
    try {
        const response = await axiosInstance.get(`/analytics/export/${type}`, {
            responseType: "blob",
        });

        // Use a more robust way to trigger download
        const blob = new Blob([response.data], { type: "text/csv" });
        const url = window.URL.createObjectURL(blob);
        const link = document.body.appendChild(document.createElement("a"));
        link.href = url;
        link.download = `${type}_report_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();

        // Clean up
        setTimeout(() => {
            window.URL.revokeObjectURL(url);
            link.remove();
        }, 100);
    } catch (error) {
        console.error("Failed to export report:", error);
        throw error;
    }
};
