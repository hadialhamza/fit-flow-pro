"use client";

import React, { useState } from "react";
import {
  Dumbbell,
  Plus,
  Search,
  Filter,
  Play,
  Edit2,
  Trash2,
  Tag,
  Layers,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import Loader from "@/components/ui/Loader";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useExercise } from "@/hooks/useExercise";
import Modal from "@/components/ui/Modal";

const ExerciseLibraryPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState(null);
  const [deletingExerciseId, setDeletingExerciseId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: "",
    category: "Strength",
    level: "Beginner",
    equipment: "",
    thumbnail: "",
    videoUrl: "",
    instructions: "",
  });

  const categories = [
    "all",
    "Strength",
    "Cardio",
    "HIT",
    "Flexibility",
    "Yoga",
  ];

  const { useGetAllExercises, useCreateExercise, useUpdateExercise, useDeleteExercise } = useExercise();

  const { data: exercisesData, isLoading } = useGetAllExercises({
    category: activeCategory,
    search: searchQuery,
  });

  const createMutation = useCreateExercise();
  const updateMutation = useUpdateExercise();
  const deleteMutation = useDeleteExercise();

  const exercises = exercisesData || [];

  const handleOpenModal = (exercise = null) => {
    if (exercise) {
      setEditingExercise(exercise);
      setFormData({
        title: exercise.title || "",
        category: exercise.category || "Strength",
        level: exercise.level || "Beginner",
        equipment: exercise.equipment || "",
        thumbnail: exercise.thumbnail || "",
        videoUrl: exercise.videoUrl || "",
        instructions: exercise.instructions || "",
      });
    } else {
      setEditingExercise(null);
      setFormData({
        title: "",
        category: "Strength",
        level: "Beginner",
        equipment: "",
        thumbnail: "",
        videoUrl: "",
        instructions: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingExercise(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingExercise) {
      await updateMutation.mutateAsync({ id: editingExercise._id || editingExercise.id, ...formData });
    } else {
      await createMutation.mutateAsync(formData);
    }
    handleCloseModal();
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
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-12 border-border/50 bg-card/50"
          />
        </div>
        <div className="flex items-center gap-1 bg-secondary/50 p-1 rounded-xl w-full md:w-auto overflow-x-auto hide-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                <Card className="group border-border/50 bg-card/60 backdrop-blur-xl rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-500 shadow-xl shadow-black/5">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={
                        exercise.thumbnail ||
                        "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=300&fit=crop"
                      }
                      alt={exercise.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-60 transition-opacity group-hover:opacity-40" />

                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-2 py-1 rounded-full bg-black/50 backdrop-blur-md text-[10px] font-black uppercase text-white tracking-widest border border-white/10">
                        {exercise.category}
                      </span>
                    </div>

                    {exercise.videoUrl && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-white shadow-lg scale-75 group-hover:scale-100 transition-transform duration-500">
                          <Play className="h-5 w-5 ml-1" />
                        </div>
                      </div>
                    )}
                  </div>

                  <CardContent className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-base font-black tracking-tight group-hover:text-primary transition-colors line-clamp-1">
                        {exercise.title}
                      </h3>
                      <span
                        className={cn(
                          "text-[10px] font-black uppercase tracking-widest",
                          exercise.level === "Beginner"
                            ? "text-green-500"
                            : exercise.level === "Intermediate"
                              ? "text-orange-500"
                              : "text-red-500",
                        )}
                      >
                        {exercise.level}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
                      <Dumbbell className="h-3 w-3" />
                      <span>{exercise.equipment || "None"}</span>
                    </div>

                    <div className="flex items-center gap-2 pt-4 border-t border-border/50">
                      <button
                        onClick={() => handleOpenModal(exercise)}
                        className="flex-1 px-3 py-2 rounded-lg bg-secondary/50 text-xs font-bold hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2"
                      >
                        <Edit2 className="h-3.5 w-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteClick(exercise._id || exercise.id)}
                        className="px-3 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </CardContent>
                </Card>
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

      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingExercise ? "Edit Exercise" : "Add New Exercise"}
        description={editingExercise ? "Update the details of this movement." : "Create a new movement for the library."}
      >
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <InputGroup
            label="Exercise Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. Barbell Deadlift"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full h-11 px-3 rounded-xl border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              >
                {categories.filter(c => c !== "all").map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium">Difficulty Level</label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full h-11 px-3 rounded-xl border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
          </div>
          <InputGroup
            label="Equipment Needed"
            value={formData.equipment}
            onChange={(e) => setFormData({ ...formData, equipment: e.target.value })}
            placeholder="e.g. Dumbbells, Barbell, None"
          />
          <InputGroup
            label="Thumbnail URL"
            value={formData.thumbnail}
            onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
            placeholder="https://images.unsplash.com/..."
          />
          <InputGroup
            label="Video/GIF URL"
            value={formData.videoUrl}
            onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
            placeholder="Exercise demonstration video link"
          />
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Instructions</label>
            <textarea
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              className="w-full min-h-[100px] p-3 rounded-xl border border-input bg-transparent text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              placeholder="Step-by-step guidance..."
            />
          </div>
          <div className="flex gap-3 pt-4">
            <Button variant="outline" type="button" onClick={handleCloseModal} className="flex-1">Cancel</Button>
            <Button type="submit" className="flex-1" isLoading={createMutation.isPending || updateMutation.isPending}>
              {editingExercise ? "Update Exercise" : "Create Exercise"}
            </Button>
          </div>
        </form>
      </Modal>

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
          <Button variant="danger" onClick={confirmDelete} className="flex-1" loading={deleteMutation.isPending}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
};

export default ExerciseLibraryPage;
