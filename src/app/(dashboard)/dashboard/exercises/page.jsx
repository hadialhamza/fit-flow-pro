"use client";

import React, { useState } from "react";
import {
  Dumbbell,
  Search,
  Filter,
  MoveUpRight,
  MonitorPlay,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { useExercise } from "@/hooks/useExercise";
import Loader from "@/components/ui/Loader";
import Image from "next/image";
import ExerciseDetailsModal from "@/components/modules/exercises/ExerciseDetailsModal";

const ITEMS_PER_PAGE = 12;

export default function UserExerciseLibraryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const categories = [
    "all",
    "Strength",
    "Cardio",
    "HIT",
    "Flexibility",
    "Yoga",
  ];

  const { useGetAllExercises } = useExercise();

  const { data, isLoading, isFetching } = useGetAllExercises({
    category: activeCategory,
    search: searchQuery,
    page: currentPage,
    limit: ITEMS_PER_PAGE,
  });

  const exercises = data?.exercises || [];
  const pagination = data?.pagination || {};

  // Reset to page 1 when filters change
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  // Pagination helpers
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

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="relative overflow-hidden rounded-2xl bg-linear-to-r from-primary/10 via-background to-secondary/30 border border-primary/20 shadow-sm p-6 lg:p-10">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center justify-center p-1.5 rounded-lg bg-primary/20 text-primary">
                <Dumbbell className="w-5 h-5" />
              </span>
              <span className="text-sm font-semibold tracking-wide text-primary uppercase">
                Training Guide
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-heading font-extrabold tracking-tight text-foreground">
              Exercise Workspace
            </h1>
            <p className="text-muted-foreground text-sm md:text-base font-medium max-w-xl">
              Explore our comprehensive library of precise exercises to perfect
              your form and maximize your fitness potential.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 bg-background/50 backdrop-blur-md px-4 py-2 rounded-xl border border-border/50 text-sm font-medium text-muted-foreground">
              <MonitorPlay className="w-4 h-4 text-primary" />
              <span>{pagination.totalExercises || 0} Total</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-card/40 p-3 rounded-2xl border border-border/50 backdrop-blur-sm">
        <div className="flex flex-1 items-center gap-2 overflow-x-auto hide-scrollbar pb-2 md:pb-0 w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-md shadow-primary/20 scale-105"
                  : "bg-background text-muted-foreground hover:bg-secondary/10 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search movements..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-border/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
          />
        </div>
      </div>

      {/* Main Content Area */}
      {isLoading ? (
        <div className="min-h-64 flex items-center justify-center rounded-2xl bg-card/30 border border-border/50">
          <Loader />
        </div>
      ) : exercises.length === 0 ? (
        <div className="min-h-64 flex flex-col items-center justify-center rounded-2xl bg-card/30 border border-dashed border-border/50 text-center space-y-3 p-8">
          <Filter className="w-10 h-10 text-muted-foreground/30" />
          <p className="font-semibold text-muted-foreground">
            No movements matched your filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("all");
              setCurrentPage(1);
            }}
            className="text-primary text-sm font-medium hover:underline"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <>
          {/* Loading overlay for page transitions */}
          <div className={`relative ${isFetching && !isLoading ? "opacity-60 pointer-events-none" : ""} transition-opacity duration-300`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {exercises.map((exercise) => (
                <Card
                  key={exercise._id}
                  className="group overflow-hidden rounded-2xl border-border/40 bg-card/60 backdrop-blur-xl shadow-lg hover:shadow-primary/5 hover:border-primary/30 transition-all duration-500 flex flex-col cursor-pointer"
                  onClick={() => setSelectedExercise(exercise)}
                >
                  {/* Thumbnail Container */}
                  <div className="relative aspect-video overflow-hidden bg-muted">
                    <Image
                      src={
                        exercise.media?.gifUrl ||
                        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438"
                      }
                      alt={exercise.name || "Exercise"}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                      unoptimized={!!exercise.media?.gifUrl}
                    />

                    {exercise.media?.gifUrl && (
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                        <div className="w-12 h-12 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.3)] transform scale-75 group-hover:scale-100 transition-all duration-500">
                          <MonitorPlay className="w-5 h-5 ml-0.5" />
                        </div>
                      </div>
                    )}

                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-md bg-black/60 backdrop-blur-md text-white border border-white/10 shadow-sm">
                        {exercise.category}
                      </span>
                    </div>
                  </div>

                  <CardContent className="p-5 flex-1 flex flex-col">
                    <div className="mb-4 flex-1">
                      <h3 className="font-bold text-lg text-foreground mb-1 line-clamp-1 group-hover:text-primary transition-colors capitalize">
                        {exercise.name}
                      </h3>
                      <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground/80 capitalize">
                        <span>{exercise.equipment || "No Eq."}</span>
                        <span className="w-1 h-1 rounded-full bg-border"></span>
                        <span>{exercise.difficulty}</span>
                      </div>
                    </div>

                    {/* Footer Action */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/40">
                      <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground group-hover:text-primary transition-colors">
                        View Guide
                      </span>
                      <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white text-muted-foreground transition-all duration-300">
                        <MoveUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 pb-2">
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
        </>
      )}

      {/* Detail Modal */}
      <ExerciseDetailsModal
        isOpen={!!selectedExercise}
        onClose={() => setSelectedExercise(null)}
        exercise={selectedExercise}
      />
    </div>
  );
}
