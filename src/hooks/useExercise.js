import { useQuery } from "@tanstack/react-query";
import * as exerciseApi from "@/api/exercise.api";

export const useExercise = () => {
  const useGetAllExercises = (filters = {}) => {
    return useQuery({
      queryKey: ["exercises", filters],
      queryFn: () => exerciseApi.getAllExercises(filters),
      staleTime: 1000 * 60 * 10,
    });
  };

  return {
    useGetAllExercises,
  };
};
