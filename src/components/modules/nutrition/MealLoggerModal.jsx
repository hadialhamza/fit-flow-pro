"use client";

import { useState, useEffect, useRef } from "react";
import Modal from "@/components/ui/Modal";
import InputGroup from "@/components/ui/InputGroup";
import { Button } from "@/components/ui/Button";
import { DatePicker } from "@/components/ui/DatePicker";
import {
  Utensils,
  Flame,
  Drumstick,
  Wheat,
  Droplet,
  Save,
  Search,
  Sparkles,
  Loader2,
} from "lucide-react";
import { useNutrition } from "@/hooks/useNutrition";
import { format } from "date-fns";
import axiosInstance from "@/lib/axios";
import { useUser } from "@/hooks/useAuth";

export default function MealLoggerModal({ isOpen, onClose }) {
  const { data: user } = useUser();
  const { useLogMealDirect } = useNutrition();
  const { mutate: logMeal, isPending } = useLogMealDirect();

  const [formData, setFormData] = useState({
    name: "",
    mealType: "Breakfast",
    calories: "",
    protein: "",
    carbs: "",
    fats: "",
    date: new Date(),
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isAiPredicting, setIsAiPredicting] = useState(false);
  
  const searchTimeout = useRef(null);
  const dropdownRef = useRef(null);

  // Handle outside click for suggestions
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchSuggestions = async (query) => {
    if (!query || query.length < 2) {
      setSuggestions([]);
      return;
    }
    setIsSearching(true);
    try {
      const { data: response } = await axiosInstance.get(`nutrition/meals?search=${query}&limit=5`);
      setSuggestions(response.data || []);
      setShowSuggestions(true);
    } catch (error) {
      console.error("Failed to fetch food suggestions", error);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    setFormData(prev => ({ ...prev, name: value }));

    if (searchTimeout.current) clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      fetchSuggestions(value);
    }, 400);
  };

  const handleSelectSuggestion = (food) => {
    setFormData({
      ...formData,
      name: food.name,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fats: food.fat || food.fats || 0,
    });
    setSearchQuery(food.name);
    setShowSuggestions(false);
  };

  const predictMacros = async () => {
    if (!formData.name) return;
    setIsAiPredicting(true);
    try {
      const { data: result } = await axiosInstance.post("ai/meal-macros", {
        mealName: formData.name,
        weight: user?.weight,
        goalType: user?.fitnessGoal?.goalType
      });
      
      if (result.success && result.data) {
        const { calories, protein, carbs, fats } = result.data;
        setFormData(prev => ({
          ...prev,
          calories: calories || prev.calories,
          protein: protein || prev.protein,
          carbs: carbs || prev.carbs,
          fats: fats || prev.fats,
        }));
      }
    } catch (error) {
      console.error("AI macro prediction failed", error);
    } finally {
      setIsAiPredicting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      date: format(formData.date, "yyyy-MM-dd"),
    };
    logMeal(payload, {
      onSuccess: () => {
        setFormData({
          ...formData,
          name: "",
          mealType: "Breakfast",
          calories: "",
          protein: "",
          carbs: "",
          fats: "",
        });
        setSearchQuery("");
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
        {/* Custom Date Selection */}
        <DatePicker
          label="Date"
          date={formData.date}
          setDate={(newDate) => setFormData({ ...formData, date: newDate })}
          required
        />

        {/* Searchable Meal Name */}
        <div className="relative" ref={dropdownRef}>
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <InputGroup
                label="Meal Name"
                id="name"
                name="name"
                placeholder="e.g., Oatmeal & Eggs"
                value={searchQuery}
                onChange={handleSearchChange}
                icon={isSearching ? Loader2 : Utensils}
                iconClassName={isSearching ? "animate-spin text-primary" : ""}
                required
                autoComplete="off"
              />
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={predictMacros}
              disabled={isAiPredicting || !formData.name}
              className="h-11 shrink-0 px-3 hover:border-primary/50 hover:bg-primary/5"
              title="Predict with AI"
            >
              <Sparkles className={`w-4 h-4 ${isAiPredicting ? 'animate-pulse text-primary' : ''}`} />
            </Button>
          </div>

          {/* Suggestions Dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute z-50 w-full mt-1 bg-background border border-border rounded-xl shadow-xl overflow-hidden backdrop-blur-xl max-h-56 overflow-y-auto thin-scrollbar">
              {suggestions.map((food, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectSuggestion(food)}
                  className="w-full px-4 py-3 text-left hover:bg-secondary/50 flex items-center justify-between group border-b border-border/20 last:border-0 transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">{food.name}</span>
                    <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{food.category}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-black text-secondary">
                    {food.calories} <span className="text-[10px] font-medium text-muted-foreground">kcal</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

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
          step="any"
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
            step="any"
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
            step="any"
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
            step="any"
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
