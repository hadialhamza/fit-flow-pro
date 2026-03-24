"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Dumbbell } from "lucide-react";
import ExerciseCard from "./ExerciseCard";
import ExerciseDetails from "./ExerciseDetails";
import { getAllExercises } from "@/api/exercise.api";

export default function ExerciseStock({ setExerciseCount }) {

  const searchParams = useSearchParams();

  const [exercises, setExercises] = useState([]);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [loading, setLoading] = useState(true);

  const searchQuery = searchParams.get("search") || "";
  const selectedType = searchParams.get("type") || "All";
  const selectedBodyPart = searchParams.get("bodyPart") || "All";
  const selectedEquipment = searchParams.get("equipment") || "All";

  // Load Data

  useEffect(() => {
    const loadExercises = async () => {
      try {
        setLoading(true);

        const params = {
          search: searchQuery || undefined,
          category: selectedType !== "All" ? selectedType : undefined,
          bodyPart: selectedBodyPart !== "All" ? selectedBodyPart : undefined,
          equipment: selectedEquipment !== "All" ? selectedEquipment : undefined,
        };

        const data = await getAllExercises(params);

        setExercises(data || []);
        setExerciseCount(data?.length || 0);
      }
      catch (error) {
        console.error("Failed to load exercises:", error);
      }
      finally {
        setLoading(false);
      }
    };

    loadExercises();
  }, [searchQuery, selectedType, selectedBodyPart, selectedEquipment]);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">

        {loading && (
          <div className="col-span-full text-center my-24">
            <p className="text-muted-foreground text-xl">
              Loading exercises...
            </p>
          </div>
        )}

        {!loading && exercises.length === 0 && (
          <div className="col-span-full text-center my-24">
            <div className="flex flex-col items-center gap-4">
              <Dumbbell className="w-16 h-16 text-muted-foreground" />
              <p className="text-muted-foreground text-2xl">
                No exercises found
              </p>
            </div>
          </div>
        )}

        {!loading && exercises.map(exercise => (
          <ExerciseCard
            key={exercise._id || exercise.id}
            exercise={exercise}
            onClick={() => setSelectedExercise(exercise)}
          />
        ))}
      </div>

      {/* Exercise Details Modal */}

      {selectedExercise && (
        <ExerciseDetails
          exercise={selectedExercise}
          exercises={exercises}
          onClose={() => setSelectedExercise(null)}
        />
      )}
    </>
  );
}