"use client";

import React, { useState } from "react";
import { Dumbbell, Clock, Hash, Flame } from "lucide-react";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import Modal from "@/components/ui/Modal";
import { useLogWorkoutMutation } from "@/hooks/useWorkout";

const WorkoutLoggerModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({
    exerciseName: "",
    sets: "",
    reps: "",
    duration: "",
    calories: "",
  });

  const { mutate: logWorkout, isPending } = useLogWorkoutMutation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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
          sets: "",
          reps: "",
          duration: "",
          calories: "",
        });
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
        <InputGroup
          label="Exercise Name"
          name="exerciseName"
          placeholder="e.g. Bench Press"
          icon={<Dumbbell />}
          value={form.exerciseName}
          onChange={handleChange}
          required
        />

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
