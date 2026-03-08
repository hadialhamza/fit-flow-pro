"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/ui/Button";
import {
  Utensils,
  Flame,
  Drumstick,
  Wheat,
  Droplet,
  Calendar as CalendarIcon,
  Save,
} from "lucide-react";
import { useNutrition } from "@/hooks/useNutrition";
import { format } from "date-fns";

export default function MealLoggerModal({ isOpen, onClose }) {
  const { useLogMealDirect } = useNutrition();
  const { mutate: logMeal, isPending } = useLogMealDirect();

  const [formData, setFormData] = useState({
    name: "",
    mealType: "Breakfast",
    calories: "",
    protein: "",
    carbs: "",
    fats: "",
    date: format(new Date(), "yyyy-MM-dd"), // Default to today
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    logMeal(formData, {
      onSuccess: () => {
        setFormData({
          ...formData, // keep the date
          name: "",
          mealType: "Breakfast",
          calories: "",
          protein: "",
          carbs: "",
          fats: "",
        });
        onClose();
      },
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Log a Meal"
      description="Track what you eat to stay aligned with your daily nutrition goals."
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {/* Date Selection */}
        <InputGroup
          label="Date"
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={handleChange}
          icon={CalendarIcon}
          required
        />

        {/* Meal Name */}
        <InputGroup
          label="Meal Name"
          id="name"
          name="name"
          placeholder="e.g., Oatmeal & Eggs"
          value={formData.name}
          onChange={handleChange}
          icon={Utensils}
          required
        />

        {/* Meal Type */}
        <div className="space-y-2">
          <label className="text-sm border-none ml-1 font-semibold text-foreground">
            Course
          </label>
          <div className="flex bg-muted/50 p-1 border border-border/50 rounded-xl overflow-x-auto hide-scrollbar">
            {["Breakfast", "Lunch", "Dinner", "Snack"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, mealType: type }))
                }
                className={`flex-1 min-w-20 text-xs font-bold py-2 rounded-lg transition-all ${
                  formData.mealType === type
                    ? "bg-primary text-white shadow-md shadow-primary/20"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Calories */}
        <InputGroup
          label="Total Calories (kcal)"
          id="calories"
          name="calories"
          type="number"
          placeholder="e.g., 450"
          value={formData.calories}
          onChange={handleChange}
          icon={Flame}
          required
          min="1"
        />

        {/* Macros */}
        <div className="grid grid-cols-3 gap-3">
          <InputGroup
            label="Protein (g)"
            id="protein"
            name="protein"
            type="number"
            placeholder="0"
            value={formData.protein}
            onChange={handleChange}
            icon={Drumstick}
            min="0"
          />
          <InputGroup
            label="Carbs (g)"
            id="carbs"
            name="carbs"
            type="number"
            placeholder="0"
            value={formData.carbs}
            onChange={handleChange}
            icon={Wheat}
            min="0"
          />
          <InputGroup
            label="Fats (g)"
            id="fats"
            name="fats"
            type="number"
            placeholder="0"
            value={formData.fats}
            onChange={handleChange}
            icon={Droplet}
            min="0"
          />
        </div>

        {/* Action Button */}
        <div className="pt-4 mt-2">
          <Button
            type="submit"
            className="w-full py-6 text-base"
            icon={<Save />}
            isLoading={isPending}
            disabled={isPending}
          >
            Save Meal
          </Button>
        </div>
      </form>
    </Modal>
  );
}
