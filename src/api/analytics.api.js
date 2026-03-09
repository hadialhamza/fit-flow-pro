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
    const response = await axiosInstance.get(`/analytics/export/${type}`, {
        responseType: "blob",
    });

    // Create a link to download the file
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${type}_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
};
