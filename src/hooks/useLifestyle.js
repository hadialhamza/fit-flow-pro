import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as lifestyleApi from "@/api/lifestyle.api";
import { customToast } from "@/components/ui/customToast";

export const useLifestyle = () => {
  const queryClient = useQueryClient();

  const useGetDailyLifestyle = (date) => {
    return useQuery({
      queryKey: ["lifestyle", date],
      queryFn: () => lifestyleApi.getDailyLifestyle(date),
      enabled: !!date,
    });
  };

  const useUpdateHydration = () => {
    return useMutation({
      mutationFn: lifestyleApi.updateHydration,
      onMutate: async (newData) => {
        // Cancel any outgoing re-fetches so they don't overwrite optimistic update
        await queryClient.cancelQueries({
          queryKey: ["lifestyle", newData.date],
        });

        // Snapshot the previous value
        const previousData = queryClient.getQueryData([
          "lifestyle",
          newData.date,
        ]);

        // Optimistically update to the new value
        if (previousData) {
          queryClient.setQueryData(["lifestyle", newData.date], {
            ...previousData,
            waterIntake: newData.waterIntake,
          });
        }
        return { previousData };
      },
      onError: (err, newData, context) => {
        // Rollback on error
        if (context?.previousData) {
          queryClient.setQueryData(
            ["lifestyle", newData.date],
            context.previousData,
          );
        }
        customToast.error(
          "Error",
          err.response?.data?.message || "Failed to log hydration",
        );
      },
      onSettled: (data, error, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["lifestyle", variables.date],
        });
        queryClient.invalidateQueries({ queryKey: ["gamification"] });
        queryClient.invalidateQueries({ queryKey: ["challenges-my"] });
      },
      onSuccess: () => {
        // Option to toast on success, but hydration is usually logged rapidly (+/-) so it might be annoying
      },
    });
  };

  const useUpdateSleep = () => {
    return useMutation({
      mutationFn: lifestyleApi.updateSleep,
      onMutate: async (newData) => {
        await queryClient.cancelQueries({
          queryKey: ["lifestyle", newData.date],
        });
        const previousData = queryClient.getQueryData([
          "lifestyle",
          newData.date,
        ]);

        if (previousData) {
          queryClient.setQueryData(["lifestyle", newData.date], {
            ...previousData,
            sleep: {
              hours: newData.hours,
              quality: newData.quality,
            },
          });
        }
        return { previousData };
      },
      onError: (err, newData, context) => {
        if (context?.previousData) {
          queryClient.setQueryData(
            ["lifestyle", newData.date],
            context.previousData,
          );
        }
        customToast.error(
          "Error",
          err.response?.data?.message || "Failed to log sleep",
        );
      },
      onSettled: (data, error, variables) => {
        queryClient.invalidateQueries({
          queryKey: ["lifestyle", variables.date],
        });
        queryClient.invalidateQueries({ queryKey: ["gamification"] });
        queryClient.invalidateQueries({ queryKey: ["challenges-my"] });
      },
      onSuccess: () => {
        customToast.success("Success", "Sleep logged successfully");
      },
    });
  };

  return {
    useGetDailyLifestyle,
    useUpdateHydration,
    useUpdateSleep,
  };
};
