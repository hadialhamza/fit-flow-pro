"use client";

import React, { useState, useEffect, useRef } from "react";
import { Dumbbell, Clock, Hash, Flame, Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import Modal from "@/components/ui/Modal";
import { useLogWorkoutMutation } from "@/hooks/useWorkout";
import { useExercise } from "@/hooks/useExercise";

const WorkoutLoggerModal = ({ isOpen, onClose }) => {
  const { useGetAllExercises } = useExercise();
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Auto-search after typing delay
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const { data: exercisesData, isFetching: isSearching } = useGetAllExercises({
    search: debouncedSearch,
    limit: 10,
  });
  const exercises = exercisesData?.exercises || [];

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const [form, setForm] = useState({
    exerciseName: "",
    exerciseId: null,
    bodyPart: null,
    target: null,
    equipment: null,
    sets: "",
    reps: "",
    duration: "",
    calories: "",
  });

  const { mutate: logWorkout, isPending } = useLogWorkoutMutation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    
    // Trigger search dropdown if typing in exercise name
    if (name === "exerciseName") {
      setForm((prev) => ({
        ...prev,
        exerciseId: null, // Wipe old ID if they manually edit
        bodyPart: null,
        target: null,
        equipment: null,
      }));
      setSearchTerm(value);
      setShowDropdown(true);
    }
  };

  const handleSelectExercise = (ex) => {
    setForm((prev) => ({
      ...prev,
      exerciseName: ex.name,
      exerciseId: ex._id,
      bodyPart: ex.bodyPart,
      target: ex.target,
      equipment: ex.equipment,
    }));
    setSearchTerm(ex.name);
    setShowDropdown(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.exerciseName || !form.sets || !form.reps || !form.duration) {
      return; // Basic validation bypass
    }

    logWorkout(form, {
      onSuccess: () => {
        // Reset form and close
        setForm({
          exerciseName: "",
          exerciseId: null,
          bodyPart: null,
          target: null,
          equipment: null,
          sets: "",
          reps: "",
          duration: "",
          calories: "",
        });
        setSearchTerm("");
        setShowDropdown(false);
        onClose();
      },
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        <>
          <Dumbbell className="h-5 w-5 text-primary" />
          Log Workout
        </>
      }
      description="Track your progress, one rep at a time."
      maxWidth="max-w-lg"
    >
      {/* Form Content */}
      <form onSubmit={handleSave} className="p-6 space-y-5">
        <div className="relative" ref={dropdownRef}>
          <InputGroup
            label="Exercise Name"
            name="exerciseName"
            placeholder="Search exercises (e.g. Bench Press)"
            icon={<Search />}
            value={form.exerciseName}
            onChange={handleChange}
            autoComplete="off"
            required
          />

          {showDropdown && (debouncedSearch.length > 0 || isSearching) && (
            <div className="absolute top-full left-0 right-0 mt-1 max-h-56 overflow-y-auto bg-background drop-shadow-2xl border border-border/50 rounded-xl shadow-xl z-9999 animate-in fade-in slide-in-from-top-2 duration-200">
              {isSearching ? (
                <div className="p-4 flex items-center justify-center text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Searching...
                </div>
              ) : exercises.length > 0 ? (
                exercises.map((ex) => (
                  <button
                    key={ex._id}
                    type="button"
                    onClick={() => handleSelectExercise(ex)}
                    className="w-full text-left px-4 py-3 hover:bg-secondary/50 focus:bg-secondary/50 transition-colors border-b last:border-0 border-border/50 flex flex-col gap-1"
                  >
                    <span className="font-semibold text-sm">{ex.name}</span>
                    <span className="text-xs text-muted-foreground capitalize">
                      {ex.bodyPart} • {ex.equipment}
                    </span>
                  </button>
                ))
              ) : (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  No exercises found. You can still save it as a custom exercise.
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputGroup
            label="Sets"
            name="sets"
            type="number"
            placeholder="0"
            icon={<Hash />}
            value={form.sets}
            onChange={handleChange}
            required
          />
          <InputGroup
            label="Reps"
            name="reps"
            type="number"
            placeholder="0"
            icon={<Hash />}
            value={form.reps}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <InputGroup
            label="Duration (mins)"
            name="duration"
            type="number"
            placeholder="45"
            icon={<Clock />}
            value={form.duration}
            onChange={handleChange}
            required
          />
          <InputGroup
            label="Calories Burned"
            name="calories"
            type="number"
            placeholder="Optionally, e.g. 150"
            icon={<Flame />}
            value={form.calories}
            onChange={handleChange}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-3 pt-4 border-t border-border mt-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isPending}>
            Save Workout
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default WorkoutLoggerModal;
