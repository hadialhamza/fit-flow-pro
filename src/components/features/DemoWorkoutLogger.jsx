"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Dumbbell, Clock, Hash } from "lucide-react";

import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { cn } from "@/lib/utils";

const DemoWorkoutLogger = () => {
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    exercise: "Bench Press",
    sets: 4,
    reps: 8,
    duration: 45,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <section className="py-20">
      {/* Section Heading */}
      <div className="text-center mb-10">
        <h3 className="text-2xl font-heading font-bold mb-2">
          Try logging a workout <span className="text-muted-foreground">(Demo)</span>
        </h3>
        <p className="text-muted-foreground">
          This is how simple <span className="font-medium">real tracking</span> feels.
        </p>
      </div>

      {/* Demo Card */}
      <Card className="max-w-xl mx-auto p-6 md:p-8">
        <form onSubmit={handleSave} className="space-y-5">
          {/* Exercise */}
          <InputGroup
            label="Exercise Name"
            name="exercise"
            icon={Dumbbell}
            value={form.exercise}
            onChange={handleChange}
          />

          {/* Sets + Reps */}
          <div className="grid grid-cols-2 gap-4">
            <InputGroup
              label="Sets"
              name="sets"
              type="number"
              icon={Hash}
              value={form.sets}
              onChange={handleChange}
            />
            <InputGroup
              label="Reps"
              name="reps"
              type="number"
              icon={Hash}
              value={form.reps}
              onChange={handleChange}
            />
          </div>

          {/* Duration */}
          <InputGroup
            label="Duration (minutes)"
            name="duration"
            type="number"
            icon={Clock}
            value={form.duration}
            onChange={handleChange}
          />

          {/* Hint */}
          <p className="text-xs text-muted-foreground">
            Today’s workout <span className="font-medium">#1</span>
          </p>

          {/* Save Button */}
          <Button type="submit" className="w-full">
            Save Workout
          </Button>
        </form>
      </Card>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-background rounded-2xl border border-border shadow-xl max-w-md w-full p-6"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
            >
              <h4 className="text-xl font-heading font-bold mb-2">
                Save your real progress
              </h4>
              <p className="text-muted-foreground mb-6">
                You’re one step away from tracking workouts, building streaks,
                and seeing real progress.
              </p>

              <div className="flex flex-col gap-3">
                <Button size="lg">Create Free Account</Button>
                <Button
                  variant="ghost"
                  onClick={() => setShowModal(false)}
                >
                  Login
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default DemoWorkoutLogger;