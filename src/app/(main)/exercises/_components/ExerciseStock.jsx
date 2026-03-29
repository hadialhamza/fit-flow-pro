"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Dumbbell, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import ExerciseCard from "./ExerciseCard";
import ExerciseDetails from "./ExerciseDetails";
import { useExercise } from "@/hooks/useExercise";

export default function ExerciseStock({ setExerciseCount }) {

  const searchParams = useSearchParams();

  const [selectedExercise, setSelectedExercise] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const searchQuery = searchParams.get("search") || "";
  const selectedType = searchParams.get("type") || "All";
  const selectedBodyPart = searchParams.get("bodyPart") || "All";
  const selectedEquipment = searchParams.get("equipment") || "All";

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedType, selectedBodyPart, selectedEquipment]);

  const { useGetAllExercises } = useExercise();

  const params = {
    search: searchQuery || undefined,
    category: selectedType !== "All" ? selectedType : undefined,
    bodyPart: selectedBodyPart !== "All" ? selectedBodyPart : undefined,
    equipment: selectedEquipment !== "All" ? selectedEquipment : undefined,
    page: currentPage,
    limit: 12,
  };

  const { data, isLoading: loading } = useGetAllExercises(params);
  
  const exercises = data?.exercises || [];
  const pagination = data?.pagination || {};

  const generatePageNumbers = () => {
    const { totalPages, currentPage: page } = pagination;
    if (!totalPages) return [];

    const pages = [];
    const maxVisible = 5;

    let start = Math.max(1, page - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    return pages;
  };

  useEffect(() => {
    if (data) {
      setExerciseCount(data.pagination?.totalExercises || exercises.length);
    } else {
      setExerciseCount(0);
    }
  }, [data, exercises.length, setExerciseCount]);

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

      {/* Pagination Controls */}
      {!loading && pagination.totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 pb-8 border-t border-border/50">
          {/* Info text */}
          <p className="text-sm text-muted-foreground font-medium order-2 sm:order-1">
            Showing{" "}
            <span className="text-foreground font-semibold">
              {(pagination.currentPage - 1) * pagination.limit + 1}
            </span>
            -
            <span className="text-foreground font-semibold">
              {Math.min(
                pagination.currentPage * pagination.limit,
                pagination.totalExercises
              )}
            </span>{" "}
            of{" "}
            <span className="text-foreground font-semibold">
              {pagination.totalExercises}
            </span>{" "}
            exercises
          </p>

          {/* Page controls */}
          <div className="flex items-center gap-1.5 order-1 sm:order-2">
            {/* First Page */}
            <button
              onClick={() => setCurrentPage(1)}
              disabled={!pagination.hasPrevPage}
              className="p-2 rounded-lg border border-border/50 bg-background text-muted-foreground hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all"
              title="First page"
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>

            {/* Previous */}
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={!pagination.hasPrevPage}
              className="p-2 rounded-lg border border-border/50 bg-background text-muted-foreground hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all"
              title="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Page Numbers */}
            {generatePageNumbers().map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`min-w-10 h-10 rounded-lg text-sm font-bold transition-all ${
                  pageNum === pagination.currentPage
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105"
                    : "border border-border/50 bg-background text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {pageNum}
              </button>
            ))}

            {/* Next */}
            <button
              onClick={() =>
                setCurrentPage((p) =>
                  Math.min(pagination.totalPages, p + 1)
                )
              }
              disabled={!pagination.hasNextPage}
              className="p-2 rounded-lg border border-border/50 bg-background text-muted-foreground hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all"
              title="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Last Page */}
            <button
              onClick={() => setCurrentPage(pagination.totalPages)}
              disabled={!pagination.hasNextPage}
              className="p-2 rounded-lg border border-border/50 bg-background text-muted-foreground hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all"
              title="Last page"
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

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