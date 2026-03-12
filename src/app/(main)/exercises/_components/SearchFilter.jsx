"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import {
  Search,
  X,
  ChevronDown,
  Dumbbell,
  HeartPulse,
  Zap,
  Activity,
  Scale,
  WalletMinimal,
  AudioWaveform,
  Leaf,
  SwatchBook,
} from "lucide-react";

export default function SearchFilter({ exerciseCount }) {

  const router = useRouter();
  const searchParams = useSearchParams();

  const searchQuery = searchParams.get("search") || "";
  const selectedType = searchParams.get("type") || "All";
  const selectedBodyPart = searchParams.get("bodyPart") || "All";
  const selectedEquipment = searchParams.get("equipment") || "All";
  const selectedDifficulty = searchParams.get("difficulty") || "All";

  // Filtered Data

  const exerciseTypes = [
    { name: "All", icon: WalletMinimal },
    { name: "Strength", icon: Dumbbell },
    { name: "Cardio", icon: HeartPulse },
    { name: "HIIT", icon: Zap },
    { name: "Flexibility", icon: AudioWaveform },
    { name: "Yoga", icon: Leaf },
    { name: "Functional", icon: Activity },
    { name: "Balance", icon: Scale },
    { name: "Sports", icon: SwatchBook }
  ];

  const bodyParts = [
    "All",
    "Full Body",
    "Chest",
    "Back",
    "Shoulders",
    "Arms",
    "Biceps",
    "Triceps",
    "Forearms",
    "Abs",
    "Core",
    "Legs",
    "Quadriceps",
    "Hamstrings",
    "Calves",
    "Glutes"
  ];

  const equipment = [
    "All",
    "Bodyweight",
    "Dumbbell",
    "Barbell",
    "Machine",
    "Cable",
    "Resistance Band",
    "Kettlebell",
    "Medicine Ball",
    "TRX",
    "Foam Roller",
  ];

  const difficulty = ["All", "Beginner", "Intermediate", "Expert"];

  const [openDropdown, setOpenDropdown] = useState(null);

  // Update Filter

  const updateFilter = (key, value) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "All" || value === "") {
      params.delete(key);
    }
    else {
      params.set(key, value);
    }

    router.push(`?${params.toString()}`, { scroll: false });
  };

  const clearFilters = () => {
    router.push("?", { scroll: false });
  };

  const hasActiveFilters =
    searchQuery ||
    selectedType !== "All" ||
    selectedBodyPart !== "All" ||
    selectedEquipment !== "All" ||
    selectedDifficulty !== "All";

  return (
    <div className="sticky z-50">
      <div className="bg-secondary/60 border border-border rounded-2xl p-5 backdrop-blur-xl shadow-lg">

        {/* Search */}
        <div className="relative mb-5">
          <input
            type="text"
            placeholder="Search exercises..."
            value={searchQuery}
            onChange={(e) => updateFilter("search", e.target.value)}
            className="w-full pl-11 pr-10 py-2.5 rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
          />

          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />

          {searchQuery && (
            <button
              onClick={() => updateFilter("search", "")}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-4 h-4 text-muted-foreground hover:text-red-600/90 hover:scale-115" />
            </button>
          )}
        </div>

        {/* Type Tabs */}
        <div className="mb-3">
          <div className="flex lg:justify-center items-center gap-2 overflow-x-auto no-scrollbar">

            {exerciseTypes.map((type) => {
              const Icon = type.icon;
              const isActive = selectedType === type.name;

              return (
                <button
                  key={type.name}
                  onClick={() => updateFilter("type", type.name)}
                  className={`flex items-center gap-2 px-3 py-1.5 rounded text-sm border whitespace-nowrap transition
                  
                  ${isActive
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  {type.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Secondary Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-3">

          <FilterDropdown
            label="Body Part"
            options={bodyParts}
            selected={selectedBodyPart}
            onChange={(v) => updateFilter("bodyPart", v)}
            id="bodyPart"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
          />

          <FilterDropdown
            label="Equipment"
            options={equipment}
            selected={selectedEquipment}
            onChange={(v) => updateFilter("equipment", v)}
            id="equipment"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
          />

          <FilterDropdown
            label="Difficulty"
            options={difficulty}
            selected={selectedDifficulty}
            onChange={(v) => updateFilter("difficulty", v)}
            id="difficulty"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
          />
        </div>

        {/* Filter Clear */}

        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {exerciseCount === 0 ? (
              "No exercises found"
            ) : (
              <>
                Showing{" "}
                <span className="text-foreground font-semibold">
                  {exerciseCount}
                </span>{" "}
                {exerciseCount === 1 ? "exercise" : "exercises"}
              </>
            )}
          </p>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 text-sm text-red-400 hover:opacity-90"
            >
              <X className="w-4 h-4" />
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterDropdown({
  label,
  options,
  selected,
  onChange,
  id,
  openDropdown,
  setOpenDropdown,
}) {

  const isOpen = openDropdown === id;

  return (
    <div className="relative">
      <button
        onClick={() => setOpenDropdown(isOpen ? null : id)}
        className={`flex items-center gap-2 px-4 py-1.5 rounded border shadow-sm text-sm transition
        
        ${selected !== "All"
            ? "border-primary text-primary"
            : "border-border text-muted-foreground hover:border-primary"
          }
        `}
      >
        {selected === "All" ? label : selected}

        <ChevronDown
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>

      {isOpen && (
        <div className="absolute mt-1 w-48 bg-background/80 border border-border rounded-xl shadow-lg z-50 overflow-hidden">

          {options.map((option) => (
            <button
              key={option}
              onClick={() => {
                onChange(option);
                setOpenDropdown(null);
              }}
              className={`block w-full text-left px-4 py-2 text-sm hover:bg-muted transition
                
                ${selected === option
                  ? "text-primary font-medium"
                  : "text-foreground"
                }
                
                `}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}