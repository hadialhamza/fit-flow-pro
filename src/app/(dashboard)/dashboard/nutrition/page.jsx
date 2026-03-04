"use client";

import { useState } from "react";
import {
  UtensilsCrossed,
  CalendarDays,
  Plus,
  Info,
  Trash2,
  Calendar as CalendarIcon,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import MealLoggerModal from "@/components/modules/nutrition/MealLoggerModal";
import DailyMacrosCard from "@/components/modules/nutrition/DailyMacrosCard";
import { useNutrition } from "@/hooks/useNutrition";
import { Card, CardContent } from "@/components/ui/Card";
import Loader from "@/components/ui/Loader";
import Modal from "@/components/ui/Modal";
import { format, subDays, addDays } from "date-fns";

export default function NutritionPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [mealToDelete, setMealToDelete] = useState(null);
  const [currentDate, setCurrentDate] = useState(new Date());

  const dateString = format(currentDate, "yyyy-MM-dd");
  const displayDate = format(currentDate, "EEEE, MMMM d");

  const { useDailyNutrition, useDeleteMeal } = useNutrition();
  const { data: dailyData, isLoading } = useDailyNutrition(dateString);
  const { mutate: deleteMeal, isPending: isDeleting } = useDeleteMeal();

  const handlePrevDay = () => setCurrentDate((prev) => subDays(prev, 1));
  const handleNextDay = () => setCurrentDate((prev) => addDays(prev, 1));

  // Disable next day if it's in the future
  const isToday = dateString === format(new Date(), "yyyy-MM-dd");

  const triggerDelete = (mealId) => {
    setMealToDelete(mealId);
    setIsDeleteModalOpen(true);
  };

  const executeDelete = () => {
    if (mealToDelete) {
      deleteMeal(mealToDelete);
      setIsDeleteModalOpen(false);
      setMealToDelete(null);
    }
  };

  const getMealTypeColor = (type) => {
    switch (type.toLowerCase()) {
      case "breakfast":
        return "text-yellow-500 bg-yellow-500/10 border-yellow-500/20";
      case "lunch":
        return "text-green-500 bg-green-500/10 border-green-500/20";
      case "dinner":
        return "text-blue-500 bg-blue-500/10 border-blue-500/20";
      default:
        return "text-purple-500 bg-purple-500/10 border-purple-500/20"; // snack
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-primary/10 via-background to-secondary/30 border border-primary/20 shadow-sm p-6">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-primary/20 text-primary">
                <UtensilsCrossed className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold tracking-wide text-primary uppercase">
                Diet Planning
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-heading font-extrabold tracking-tight text-foreground">
              Fuel Your <span className="text-secondary">Body</span>
            </h1>

            <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl">
              Log your meals daily and monitor your intake of macro nutrients to
              perfectly match your caloric needs.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            {/* Date Navigator */}
            <div className="flex items-center gap-3 bg-secondary/5 border border-border/50 rounded-xl p-1">
              <button
                onClick={handlePrevDay}
                className="px-3 py-2 rounded-lg hover:bg-background shadow-xs transition-all text-xs font-bold uppercase text-muted-foreground hover:text-foreground"
              >
                Prev
              </button>
              <div className="flex items-center gap-1.5 px-2">
                <CalendarIcon className="w-3.5 h-3.5 text-primary" />
                <span className="text-xs font-bold text-foreground">
                  {displayDate}
                </span>
              </div>
              <button
                onClick={handleNextDay}
                disabled={isToday}
                className={`px-3 py-2 rounded-lg transition-all text-xs font-bold uppercase ${isToday ? "opacity-30 cursor-not-allowed" : "hover:bg-background shadow-xs text-muted-foreground hover:text-foreground"}`}
              >
                Next
              </button>
            </div>

            <Button
              onClick={() => setIsModalOpen(true)}
              icon={<Plus className="w-4 h-4" />}
            >
              Log Meal
            </Button>
          </div>
        </div>
      </div>

      <MealLoggerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Delete Meal"
        description="Are you sure you want to delete this meal record? This action cannot be undone."
        maxWidth="max-w-sm"
      >
        <div className="p-6 pt-2 flex flex-col-reverse sm:flex-row items-center justify-end gap-3">
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => setIsDeleteModalOpen(false)}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            className="w-full sm:w-auto bg-red-500/10 hover:bg-red-600 hover:text-white text-red-500 border border-red-500/20"
            onClick={executeDelete}
            isLoading={isDeleting}
            disabled={isDeleting}
          >
            Delete
          </Button>
        </div>
      </Modal>

      {/* Main Content Area */}
      {isLoading ? (
        <div className="min-h-100 flex items-center justify-center border border-border/50 rounded-2xl bg-card/30">
          <Loader fullScreen={false} />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left Col: Daily Macros */}
          <div className="lg:col-span-1">
            <DailyMacrosCard
              targets={dailyData?.targets}
              consumed={dailyData?.consumed}
            />
          </div>

          {/* Right Col: Meal History */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-lg font-bold font-heading">Logged Meals</h3>
              <div className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                <Info className="w-3 h-3" />
                <span>Daily History</span>
              </div>
            </div>

            {!dailyData?.meals || dailyData.meals.length === 0 ? (
              <Card className="border-dashed border-border/50 bg-secondary/5">
                <CardContent className="flex flex-col items-center justify-center p-12 text-center text-muted-foreground">
                  <UtensilsCrossed className="w-10 h-10 mb-4 opacity-20" />
                  <p className="text-sm font-medium">
                    No meals logged for this day.
                  </p>
                  <p className="text-xs mt-1">
                    Click &quot;Log Meal&quot; to add your first entry.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {dailyData.meals.map((meal) => (
                  <Card
                    key={meal._id}
                    className="group overflow-hidden border-border/50 bg-card/60 backdrop-blur-md shadow-md shadow-black/5 hover:border-primary/30 transition-all"
                  >
                    <CardContent className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1 w-full sm:max-w-xs xl:max-w-sm">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded border ${getMealTypeColor(meal.mealType)}`}
                          >
                            {meal.mealType}
                          </span>
                          <span className="text-xs text-muted-foreground/70 font-medium whitespace-nowrap">
                            {format(new Date(meal.createdAt), "h:mm a")}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-foreground line-clamp-1">
                          {meal.name}
                        </h4>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 sm:gap-6 shrink-0">
                        <div className="flex flex-col">
                          <span className="text-lg font-black font-heading leading-none text-secondary tracking-tight">
                            {meal.calories}
                          </span>
                          <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider mt-0.5">
                            Kcal
                          </span>
                        </div>
                        <div className="h-8 w-px bg-border/50 hidden sm:block"></div>
                        <div className="flex items-center gap-4 text-xs font-semibold text-muted-foreground/80">
                          <div className="flex flex-col">
                            <span className="text-foreground">
                              {meal.protein}g
                            </span>
                            <span className="text-[9px] uppercase tracking-wider text-muted-foreground/60">
                              Pro
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-foreground">
                              {meal.carbs}g
                            </span>
                            <span className="text-[9px] uppercase tracking-wider text-muted-foreground/60">
                              Carb
                            </span>
                          </div>
                          <div className="flex flex-col">
                            <span className="text-foreground">
                              {meal.fats}g
                            </span>
                            <span className="text-[9px] uppercase tracking-wider text-muted-foreground/60">
                              Fat
                            </span>
                          </div>
                        </div>

                        <button
                          onClick={() => triggerDelete(meal._id)}
                          className="p-2 ml-auto sm:ml-2 rounded-lg bg-red-500/5 text-red-500/40 hover:bg-red-500 hover:text-white transition-all group-hover:text-red-500"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
