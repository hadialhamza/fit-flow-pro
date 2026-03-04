"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Dumbbell, Clock, Hash, X, Flame } from "lucide-react";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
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
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Modal Container */}
          <motion.div
            className="bg-card w-full max-w-lg rounded-2xl border border-border shadow-2xl relative overflow-hidden"
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border bg-muted/30">
              <div>
                <h3 className="text-xl font-heading font-bold flex items-center gap-2">
                  <Dumbbell className="h-5 w-5 text-primary" />
                  Log Workout
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Track your progress, one rep at a time.
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                icon={<X className="h-4 w-4" />}
              ></Button>
            </div>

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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WorkoutLoggerModal;
