"use client";

import React, { useState } from "react";
import {
  Dumbbell,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  Tag,
  Layers,
  Activity,
  X,
  Trash2Icon,
  Blend,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import Loader from "@/components/ui/Loader";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useExercise } from "@/hooks/useExercise";
import Modal from "@/components/ui/Modal";
import { customToast } from "@/components/ui/customToast";

const ITEMS_PER_PAGE = 12;

const ExerciseLibraryPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState(null);
  const [deletingExerciseId, setDeletingExerciseId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    images: ["", "", "", ""],
    videoUrl: "",
    category: [],
    bodyParts: [],
    equipment: [],
    primaryMuscles: [],
    secondaryMuscles: [],
    description: "",
    instructions: [""],
    tips: [""],
    sets: {
      beginner: { sets: "", reps: "" },
      intermediate: { sets: "", reps: "" },
      expert: { sets: "", reps: "" }
    }
  });

  const categoriesOpt = [
    "Strength",
    "Cardio",
    "HIIT",
    "Flexibility",
    "Yoga",
    "Functional",
    "Balance"
  ];

  const bodyPartsOpt = [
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

  const equipmentsOpt = [
    "Bodyweight",
    "Dumbbell",
    "Barbell",
    "Kettlebell",
    "Medicine Ball",
    "Machine",
    "Cable",
    "Resistance Band",
    "Battle Rope",
    "TRX",
    "Bench",
    "Pull-up Bar",
    "Dip Bars",
    "Exercise Ball",
    "Foam Roller",
    "Box",
    "Sandbag",
    "Sled"
  ];

  const primaryMusclesOpt = [
    "Chest",
    "Back",
    "Shoulders",
    "Biceps",
    "Triceps",
    "Forearms",
    "Abs",
    "Obliques",
    "Lower Back",
    "Glutes",
    "Quads",
    "Hamstrings",
    "Calves",
    "Hip Flexors",
    "Traps",
    "Lats"
  ];

  const secondaryMusclesOpt = [
    "Biceps",
    "Triceps",
    "Forearms",
    "Shoulders",
    "Abs",
    "Obliques",
    "Core",
    "Glutes",
    "Hamstrings",
    "Quads",
    "Calves",
    "Lower Back",
    "Traps",
    "Lats"
  ];

  const { useGetAllExercises, useCreateExercise, useUpdateExercise, useDeleteExercise } = useExercise();

  const { data, isLoading, isFetching } = useGetAllExercises({
    category: activeCategory,
    search: searchQuery,
    page: currentPage,
    limit: ITEMS_PER_PAGE,
  });

  const createMutation = useCreateExercise();
  const updateMutation = useUpdateExercise();
  const deleteMutation = useDeleteExercise();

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

  const validateForm = () => {
    if (!formData.title.trim()) return "Exercise Title is required";
    if (formData.category.length === 0) return "Select at lease one category";
    if (formData.bodyParts.length === 0) return "Select at lease one body area";
    if (formData.equipment.length === 0) return "Select at lease one equipment";
    if (formData.primaryMuscles.length === 0) return "Select at lease one primary muscle";
    if (formData.secondaryMuscles.length === 0) return "Select at lease one secondary muscle";
    if (formData.images.filter(Boolean).length === 0) return "Add image";
    if (!formData.description.trim()) return "Description required";
    if (formData.instructions.filter(Boolean).length === 0) return "Add at least one instruction";
    if (formData.tips.filter(Boolean).length === 0) return "Add at least one tip";
    if (!formData.sets.beginner.sets || !formData.sets.beginner.reps) return "Beginner sets & reps required";
    return null;
  };

  const handleOpenModal = (exercise = null) => {
    if (exercise) {
      setEditingExercise(exercise);
      setFormData({
        title: exercise.title || "",
        images: exercise.images || ["", "", "", ""],
        videoUrl: exercise.videoUrl || "",
        category: exercise.category || [],
        bodyParts: exercise.bodyParts || [],
        equipment: exercise.equipment || [],
        primaryMuscles: exercise.primaryMuscles || [],
        secondaryMuscles: exercise.secondaryMuscles || [],
        description: exercise.description || "",
        instructions: exercise.instructions || [""],
        tips: exercise.tips || [""],
        sets: exercise.sets || {
          beginner: { sets: "", reps: "" },
          intermediate: { sets: "", reps: "" },
          expert: { sets: "", reps: "" }
        },
      });
    } else {
      setEditingExercise(null);
      setFormData({
        title: "",
        images: ["", "", "", ""],
        videoUrl: "",
        category: [],
        bodyParts: [],
        equipment: [],
        primaryMuscles: [],
        secondaryMuscles: [],
        description: "",
        instructions: [""],
        tips: [""],
        sets: {
          beginner: { sets: "", reps: "" },
          intermediate: { sets: "", reps: "" },
          expert: { sets: "", reps: "" }
        },
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingExercise(null);
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   if (editingExercise) {
  //     await updateMutation.mutateAsync({ id: editingExercise._id || editingExercise.id, ...formData });
  //   } else {
  //     await createMutation.mutateAsync(formData);
  //   }
  //   handleCloseModal();
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const error = validateForm();
    if (error) return customToast.error("Error", error);

    const cleanedImages = formData.images.filter(Boolean);

    try {
      if (editingExercise) {
        await updateMutation.mutateAsync({
          id: editingExercise._id || editingExercise.id,
          ...formData,
          images: cleanedImages
        });
      }
      else {
        await createMutation.mutateAsync({
          ...formData,
          images: cleanedImages
        });
      }
      handleCloseModal();
    }
    catch (err) {
      console.error(err);
    }
  };

  const handleDeleteClick = (id) => {
    setDeletingExerciseId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (deletingExerciseId) {
      await deleteMutation.mutateAsync(deletingExerciseId);
      setIsDeleteModalOpen(false);
      setDeletingExerciseId(null);
    }
  };

  const toggleSelect = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value)
        ? prev[field].filter((item) => item !== value)
        : [...prev[field], value],
    }));
  };

  const handleArrayChange = (field, index, value) => {
    const updated = [...formData[field]];
    updated[index] = value;
    setFormData({ ...formData, [field]: updated });
  };

  const addArrayItem = (field) => {
    setFormData({
      ...formData,
      [field]: [...formData[field], ""],
    });
  };

  const removeArrayItem = (field, index) => {
    const updated = formData[field].filter((_, i) => i !== index);
    setFormData({ ...formData, [field]: updated });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
            <Layers className="h-4 w-4" /> Content Repository
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            Exercise & Content Library
          </h1>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" icon={<Tag className="w-4 h-4" />}>
            Manage Categories
          </Button>
          <Button onClick={() => handleOpenModal()} icon={<Plus className="w-4 h-4" />}>Add Exercise</Button>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="w-full md:flex-1">
          <InputGroup
            placeholder="Search exercises by title or equipment..."
            icon={Search}
            value={searchQuery}
            onChange={handleSearchChange}
            className="h-12 border-border/50 bg-card/50"
          />
        </div>

        <div className="flex items-center gap-1 bg-secondary/50 p-1 rounded-xl w-full md:w-auto overflow-x-auto hide-scrollbar">
          {categoriesOpt.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap",
                activeCategory === cat
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      {isLoading ? (
        <div className="min-h-100 flex items-center justify-center rounded-xl bg-card/30 border border-border/50">
          <Loader fullScreen={false} />
        </div>
      ) : exercises.length === 0 ? (
        <div className="flex flex-col items-center justify-center space-y-4 py-24 px-4 rounded-xl border-2 border-dashed border-border/50 bg-secondary/5" onClick={() => handleOpenModal()}>
          <Filter className="h-12 w-12 text-muted-foreground/30" />
          <h3 className="text-xl font-bold font-heading text-foreground">
            No Exercises Found
          </h3>

          <p className="text-sm text-muted-foreground text-center max-w-sm">
            Adjust your filters or search query to find the movements you are
            looking for. Click here to add your first exercise.
          </p>

          <Button
            variant="outline"
            onClick={(e) => {
              e.stopPropagation();
              setSearchQuery("");
              setActiveCategory("all");
            }}
            className="mt-4"
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {exercises.map((exercise, i) => (
              <motion.div
                key={exercise._id || exercise.id || i}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="group bg-secondary/70 border border-border/70 rounded-2xl overflow-hidden hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5 transition-all">

                  {/* Image */}
                  <div className="relative h-44 overflow-hidden bg-muted">
                    <Image
                      src={
                        exercise.media?.gifUrl ||
                        (Array.isArray(exercise.images) ? exercise.images[0] : exercise.images) ||
                        "https://res.cloudinary.com/djmfhatti/image/upload/v1774424791/josh-duke-RNbKTcDdTp8-unsplash_let15f.jpg"
                      }
                      alt={exercise.name || exercise.title || "Exercise"}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      unoptimized={!!exercise.media?.gifUrl}
                      onError={(e) => {
                        e.currentTarget.src = "https://res.cloudinary.com/djmfhatti/image/upload/v1774424791/josh-duke-RNbKTcDdTp8-unsplash_let15f.jpg";
                        e.currentTarget.srcset = "";
                      }}
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

                    {/* Category */}
                    <div
                      className="absolute top-3 left-3 flex flex-wrap gap-1.5 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-0"
                    >
                      {exercise.category.map(cat => (
                        <span key={cat} className="text-xs px-2.5 py-1 bg-linear-to-r from-black/40 to-black/50 text-white font-semibold rounded-full">
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <h3 className="font-black tracking-tight group-hover:text-primary transition-colors line-clamp-1">
                      {exercise.title}
                    </h3>

                    <div className="flex items-center gap-1">
                      <Activity className="h-3.5 w-3.5" />
                      {exercise.bodyParts?.map(part => (
                        <span key={part} className="text-xs px-2.5 py-1 bg-linear-to-r from-purple-400/10 to-purple-400/30 text-foreground rounded">
                          {part}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1">
                      <Dumbbell className="h-3.5 w-3.5" />
                      {exercise.equipment.map(eq => (
                        <span key={eq} className="text-xs px-2.5 py-1 bg-linear-to-r from-indigo-400/10 to-indigo-400/30 text-foreground rounded">
                          {eq}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t-2 border-border">
                      <button
                        onClick={() => handleOpenModal(exercise)}
                        className="flex-1 px-3 py-1.5 rounded-lg bg-muted-foreground/10 cursor-pointer text-xs font-bold hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
                      >
                        <Edit2 className="h-3.5 w-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteClick(exercise._id || exercise.id)}
                        className="px-2 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Add New Placeholder Card */}
          <motion.div
            onClick={() => handleOpenModal()}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="border-2 border-dashed border-border/50 rounded-2xl flex flex-col items-center justify-center p-8 hover:border-primary/50 cursor-pointer transition-all group gap-4 bg-primary/5"
          >
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-lg shadow-primary/5">
              <Plus className="h-8 w-8" />
            </div>

            <div className="text-center">
              <p className="font-black text-sm uppercase tracking-widest">
                Add New Content
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Upload tutorials, form gif or instructions
              </p>
            </div>
          </motion.div>
        </div>
      )}

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 pb-2">
          <p className="text-sm text-muted-foreground font-medium order-2 sm:order-1">
            Showing{" "}
            <span className="text-foreground font-semibold">
              {(pagination.currentPage - 1) * pagination.limit + 1}
            </span>
            -
            <span className="text-foreground font-semibold">
              {Math.min(pagination.currentPage * pagination.limit, pagination.totalExercises)}
            </span>{" "}
            of{" "}
            <span className="text-foreground font-semibold">{pagination.totalExercises}</span>{" "}
            exercises
          </p>

          <div className="flex items-center gap-1.5 order-1 sm:order-2">
            <button onClick={() => setCurrentPage(1)} disabled={!pagination.hasPrevPage}
              className="p-2 rounded-lg border border-border/50 bg-background text-muted-foreground hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all" title="First page">
              <ChevronsLeft className="w-4 h-4" />
            </button>
            <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={!pagination.hasPrevPage}
              className="p-2 rounded-lg border border-border/50 bg-background text-muted-foreground hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all" title="Previous page">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {generatePageNumbers().map((pageNum) => (
              <button key={pageNum} onClick={() => setCurrentPage(pageNum)}
                className={`min-w-10 h-10 rounded-lg text-sm font-bold transition-all ${
                  pageNum === pagination.currentPage
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105"
                    : "border border-border/50 bg-background text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}>
                {pageNum}
              </button>
            ))}
            <button onClick={() => setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))} disabled={!pagination.hasNextPage}
              className="p-2 rounded-lg border border-border/50 bg-background text-muted-foreground hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all" title="Next page">
              <ChevronRight className="w-4 h-4" />
            </button>
            <button onClick={() => setCurrentPage(pagination.totalPages)} disabled={!pagination.hasNextPage}
              className="p-2 rounded-lg border border-border/50 bg-background text-muted-foreground hover:bg-primary hover:text-white hover:border-primary disabled:opacity-30 disabled:pointer-events-none transition-all" title="Last page">
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fadeIn">

          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleCloseModal}
          />

          {/* Modal Container */}
          <div className="relative w-full max-w-4xl max-h-[95vh] overflow-y-auto backdrop-blur-xl bg-background border border-border rounded-xl shadow-2xl animate-scaleIn">

            {/* Header */}
            <div className="sticky top-0 z-10 backdrop-blur-xl bg-border/30 border-b-4 border-border px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    {editingExercise ? "Edit Exercise" : "Create New Exercise"}
                  </h2>

                  <p className="text-sm text-muted-foreground mt-1">
                    {editingExercise
                      ? "Update exercise information and save changes"
                      : "Add a new exercise to the library"}
                  </p>
                </div>

                <button
                  onClick={handleCloseModal}
                  className="w-10 h-10 rounded-xl bg-muted hover:opacity-80 border border-border flex items-center justify-center transition-all text-foreground"
                >
                  <X className="cursor-pointer hover:text-red-500/60 w-4.5 h-4.5 hover:scale-120" />
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">

              {/* Title */}
              <div>
                <label className="block font-semibold text-sm text-foreground mb-1.5">
                  Exercise Title
                </label>

                <input
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  placeholder="e.g., Barbell Deadlift"
                />
              </div>

              {/* Categories */}
              <div>
                <label className="block font-semibold text-sm text-foreground mb-1.5">
                  Category
                </label>

                <div className="flex flex-wrap gap-2">
                  {categoriesOpt.map((cat) => {

                    const selected = formData.category.includes(cat);

                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => toggleSelect("category", cat)}
                        className={`px-2 py-0.5 rounded border cursor-pointer text-[13px] ${selected
                          ? "bg-purple-400 text-white border-purple-400"
                          : "border-purple-300 hover:bg-purple-200 hover:text-black"
                          }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Body Parts */}
              <div>
                <label className="block font-semibold text-sm text-foreground mb-1.5">
                  Body Parts
                </label>

                <div className="flex flex-wrap gap-2">
                  {bodyPartsOpt.map((part) => {

                    const selected = formData.bodyParts.includes(part);

                    return (
                      <button
                        key={part}
                        type="button"
                        onClick={() => toggleSelect("bodyParts", part)}
                        className={`px-2 py-0.5 rounded border cursor-pointer text-[13px] ${selected
                          ? "bg-blue-400 text-white border-blue-400"
                          : "border-blue-300 hover:bg-blue-200 hover:text-black"
                          }`}
                      >
                        {part}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Equipments */}
              <div>
                <label className="block font-semibold text-sm text-foreground mb-1.5">
                  Equipment
                </label>

                <div className="flex flex-wrap gap-2">
                  {equipmentsOpt.map((eq) => {

                    const selected = formData.equipment.includes(eq);

                    return (
                      <button
                        key={eq}
                        type="button"
                        onClick={() => toggleSelect("equipment", eq)}
                        className={`px-2 py-0.5 rounded border cursor-pointer text-[13px] ${selected
                          ? "bg-indigo-400 text-white border-indigo-400"
                          : "border-indigo-300 hover:bg-indigo-200 hover:text-black"
                          }`}
                      >
                        {eq}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Primary Muscles */}
              <div>
                <label className="block font-semibold text-sm text-foreground mb-1.5">
                  Primary Muscles
                </label>

                <div className="flex flex-wrap gap-2">
                  {primaryMusclesOpt.map((muscle) => {

                    const selected = formData.primaryMuscles.includes(muscle);

                    return (
                      <button
                        key={muscle}
                        type="button"
                        onClick={() => toggleSelect("primaryMuscles", muscle)}
                        className={`px-2 py-0.5 rounded border cursor-pointer text-[13px] ${selected
                          ? "bg-lime-600 text-white border-lime-500"
                          : "border-lime-400 hover:bg-lime-200 hover:text-black"
                          }`}
                      >
                        {muscle}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Secondary Muscles */}
              <div>
                <label className="block font-semibold text-sm text-foreground mb-1.5">
                  Secondary Muscles
                </label>

                <div className="flex flex-wrap gap-2">
                  {secondaryMusclesOpt.map((muscle) => {
                    const selected = formData.secondaryMuscles.includes(muscle);

                    return (
                      <button
                        key={muscle}
                        type="button"
                        onClick={() => toggleSelect("secondaryMuscles", muscle)}
                        className={`px-2 py-0.5 rounded border cursor-pointer text-[13px] ${selected
                          ? "bg-fuchsia-400 text-white border-fuchsia-400"
                          : "border-fuchsia-300 hover:bg-fuchsia-200 hover:text-black"
                          }`}
                      >
                        {muscle}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Video/GIF URL */}
              <div>
                <label className="block font-semibold text-sm text-foreground mb-1.5">
                  Video/GIF URL
                </label>

                <input
                  value={formData.videoUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, videoUrl: e.target.value })
                  }
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                  placeholder="https://..."
                />
              </div>

              {/* Image URLs */}
              <div className="md:col-span-2">
                <label className="block font-semibold text-sm text-foreground mb-1.5">
                  Thumbnail Images
                </label>

                <div className="grid md:grid-cols-2 gap-3">

                  {formData.images.map((img, i) => (
                    <input
                      key={i}
                      placeholder={`Image URL ${i + 1}`}
                      value={img}
                      onChange={(e) => {

                        const updated = [...formData.images]
                        updated[i] = e.target.value

                        setFormData({ ...formData, images: updated })
                      }}
                      className="w-full px-2.5 py-1.5 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    />
                  ))}
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block font-semibold text-sm text-foreground mb-1.5">
                  Description
                </label>

                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  className="w-full px-2.5 py-1.5 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                />
              </div>

              {/* Instructions */}
              <div className="flex justify-between items-center mb-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  Instructions
                </h3>

                <button
                  type="button"
                  onClick={() => addArrayItem("instructions")}
                  className="px-2 py-1 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-md text-xs text-green-600 font-medium transition flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  Add Step
                </button>
              </div>

              {formData.instructions.map((ins, index) => (
                <div key={index} className=" flex items-center gap-2">
                  {/* Step Number */}
                  <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-sm font-bold">
                    {index + 1}
                  </span>

                  <input
                    value={ins}
                    onChange={(e) =>
                      handleArrayChange("instructions", index, e.target.value)
                    }
                    className="flex-1 px-2.5 py-1.5 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    placeholder={`Step ${index + 1}...`}
                  />

                  {formData.instructions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem("instructions", index)}
                      className="text-red-400 hover:text-red-500 cursor-pointer"
                    >
                      <Trash2Icon className="w-5.5 h-5.5" />
                    </button>
                  )}
                </div>
              ))}

              {/* Tips */}
              <div className="flex justify-between items-center mb-1.5">
                <h3 className="text-sm font-semibold text-foreground">
                  Pro Tips
                </h3>

                <button
                  type="button"
                  onClick={() => addArrayItem("tips")}
                  className="px-2 py-1 bg-accent/10 hover:bg-accent/20 border border-accent/30 rounded-md text-xs text-orange-600 font-medium transition flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  Add Tip
                </button>
              </div>

              {formData.tips.map((tip, index) => (
                <div key={index} className=" flex items-center gap-2">
                  <Blend className="w-6.5 h-6.5 text-accent/70" />

                  <input
                    key={index}
                    value={tip}
                    onChange={(e) =>
                      handleArrayChange("tips", index, e.target.value)
                    }
                    className="w-full px-2.5 py-1.5 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    placeholder={`Tip ${index + 1}...`}
                  />

                  {formData.tips.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem("tips", index)}
                      className="text-red-400 hover:text-red-500 cursor-pointer"
                    >
                      <Trash2Icon className="w-5.5 h-5.5" />
                    </button>
                  )}
                </div>
              ))}

              {/* Sets & Reps */}
              <h3 className="font-semibold text-sm text-foreground mb-1.5">
                Recommended Sets & Reps
              </h3>

              <div className="grid md:grid-cols-3 gap-3">

                {/* Beginner */}
                <div>
                  <label className="block text-sm text-green-600 mb-1">
                    Beginner
                  </label>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="1"
                      placeholder="Sets"
                      value={formData.sets.beginner.sets || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          sets: {
                            ...formData.sets,
                            beginner: {
                              ...formData.sets.beginner,
                              sets: e.target.value
                            }
                          }
                        })
                      }
                      className="w-full px-2 py-1 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    />

                    <span className="text-xl text-muted-foreground">×</span>

                    <input
                      type="number"
                      min="1"
                      placeholder="Reps"
                      value={formData.sets.beginner.reps || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          sets: {
                            ...formData.sets,
                            beginner: {
                              ...formData.sets.beginner,
                              reps: e.target.value
                            }
                          }
                        })
                      }
                      className="w-full px-2 py-1 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    />
                  </div>
                </div>

                {/* Intermediate */}
                <div>
                  <label className="block text-sm text-yellow-600 mb-1">
                    Intermediate
                  </label>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Sets"
                      value={formData.sets.intermediate.sets || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          sets: {
                            ...formData.sets,
                            intermediate: {
                              ...formData.sets.intermediate,
                              sets: e.target.value
                            }
                          }
                        })
                      }
                      className="w-full px-2 py-1 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    />

                    <span className="text-xl text-muted-foreground">×</span>

                    <input
                      type="number"
                      placeholder="Reps"
                      value={formData.sets.intermediate.reps || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          sets: {
                            ...formData.sets,
                            intermediate: {
                              ...formData.sets.intermediate,
                              reps: e.target.value
                            }
                          }
                        })
                      }
                      className="w-full px-2 py-1 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    />
                  </div>
                </div>

                {/* Advanced */}
                <div>
                  <label className="block text-sm text-red-600 mb-1">
                    Advanced
                  </label>

                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      placeholder="Sets"
                      value={formData.sets.expert.sets || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          sets: {
                            ...formData.sets,
                            expert: {
                              ...formData.sets.expert,
                              sets: e.target.value
                            }
                          }
                        })
                      }
                      className="w-full px-2 py-1 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    />

                    <span className="text-xl text-muted-foreground">×</span>

                    <input
                      type="number"
                      placeholder="Reps"
                      value={formData.sets.expert.reps || ""}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          sets: {
                            ...formData.sets,
                            expert: {
                              ...formData.sets.expert,
                              reps: e.target.value
                            }
                          }
                        })
                      }
                      className="w-full px-2 py-1 bg-background border border-border rounded text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 py-2 bg-secondary text-secondary-foreground rounded-full cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex-1 py-2 bg-primary text-primary-foreground rounded-full cursor-pointer"
                >
                  {editingExercise ? "Update Exercise" : "Create Exercise"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Deletion"
        description="Are you sure you want to delete this exercise? This action cannot be undone."
        maxWidth="max-w-sm"
      >
        <div className="p-6 flex gap-3">
          <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)} className="flex-1">Cancel</Button>
          <Button variant="danger" onClick={confirmDelete} className="flex-1" isLoading={deleteMutation.isPending}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
};

export default ExerciseLibraryPage;
