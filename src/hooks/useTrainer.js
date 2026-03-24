"use client";

import { useQuery } from "@tanstack/react-query";
import * as trainerApi from "@/api/trainer.api";

/**
 * Hook to fetch trainer dashboard overview
 */
export const useTrainerOverview = () => {
  return useQuery({
    queryKey: ["trainer", "overview"],
    queryFn: trainerApi.getTrainerOverview,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

/**
 * Hook to fetch all clients
 */
export const useTrainerClients = () => {
  return useQuery({
    queryKey: ["trainer", "clients"],
    queryFn: trainerApi.getTrainerClients,
    staleTime: 1000 * 60 * 5,
  });
};

/**
 * Hook to fetch single client details
 */
export const useClientDetails = (clientId) => {
  return useQuery({
    queryKey: ["trainer", "client", clientId],
    queryFn: () => trainerApi.getClientDetails(clientId),
    enabled: !!clientId,
    staleTime: 1000 * 60 * 3,
  });
};

/**
 * Hook to fetch trainer schedule
 */
export const useTrainerSchedule = (params = {}) => {
  return useQuery({
    queryKey: ["trainer", "schedule", params],
    queryFn: () => trainerApi.getTrainerSchedule(params),
    staleTime: 1000 * 60 * 5,
  });
};
