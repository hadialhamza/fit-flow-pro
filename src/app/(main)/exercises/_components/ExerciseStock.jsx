"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Dumbbell } from "lucide-react";
import ExerciseCard from "./ExerciseCard";
import ExerciseDetails from "./ExerciseDetails";

export default function ExerciseStock({ setExerciseCount }) {

  const searchParams = useSearchParams();

  const [allExercises, setAllExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [selectedExercise, setSelectedExercise] = useState(null);

  const searchQuery = searchParams.get("search") || "";
  const selectedType = searchParams.get("type") || "All";
  const selectedBodyPart = searchParams.get("bodyPart") || "All";
  const selectedEquipment = searchParams.get("equipment") || "All";
  const selectedDifficulty = searchParams.get("difficulty") || "All";

  // Load Data
  useEffect(() => {
    const loadExercises = async () => {
      const res = await fetch("/Exercises.json");
      const data = await res.json();
      setAllExercises(data);
      setFilteredExercises(data);
      setExerciseCount(data.length);
    };

    loadExercises();
  }, [setExerciseCount]);

  // Filtering

  useEffect(() => {

    let filtered = [...allExercises];

    // Search
    if (searchQuery) {
      filtered = filtered.filter((ex) =>
        ex.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Type
    if (selectedType !== "All") {
      filtered = filtered.filter((ex) =>
        ex.types?.includes(selectedType)
      );
    }

    // Body Part
    if (selectedBodyPart !== "All") {
      filtered = filtered.filter((ex) =>
        ex.bodyParts?.includes(selectedBodyPart)
      );
    }

    // Equipment
    if (selectedEquipment !== "All") {
      filtered = filtered.filter((ex) =>
        ex.equipment?.includes(selectedEquipment)
      );
    }

    // Difficulty
    if (selectedDifficulty !== "All") {
      filtered = filtered.filter((ex) =>
        ex.difficulty === selectedDifficulty
      );
    }

    setFilteredExercises(filtered);
    setExerciseCount(filtered.length);

  }, [
    searchQuery,
    selectedType,
    selectedBodyPart,
    selectedEquipment,
    selectedDifficulty,
    allExercises,
    setExerciseCount
  ]);

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {filteredExercises.length === 0 && (
          <div className="col-span-full text-center my-24">
            <div className="flex flex-col items-center gap-4">
              <Dumbbell className="w-16 h-16 text-muted-foreground" />
              <p className="text-muted-foreground text-2xl">
                No exercises found
              </p>
            </div>
          </div>
        )}

        {filteredExercises.map(exercise => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            onClick={() => setSelectedExercise(exercise)}
          />
        ))}
      </div>

      {/* Exercise Details Modal */}

      {selectedExercise && (
        <ExerciseDetails
          exercise={selectedExercise}
          exercises={allExercises}
          onClose={() => setSelectedExercise(null)}
        />
      )}
    </>
  );
}