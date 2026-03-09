"use client";

import React, { useState } from "react";
import {
  Trophy,
  Plus,
  Calendar,
  Users,
  Star,
  Medal,
  Target,
  Zap,
  Clock,
  Flame,
  MoreHorizontal,
  ChevronRight,
  Award,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import Loader from "@/components/ui/Loader";
import Modal from "@/components/ui/Modal";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { useChallenge } from "@/hooks/useChallenge";

const ChallengesManagementPage = () => {
  const [view, setView] = useState("challenges");

  // Modal & Form State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingChallenge, setEditingChallenge] = useState(null);
  const [deletingChallengeId, setDeletingChallengeId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    type: "Time-bound",
    intensity: "Moderate",
    daysLeft: 7,
    description: "",
  });

  const { useGetAllChallenges, useCreateChallenge, useUpdateChallenge, useDeleteChallenge } = useChallenge();

  const { data: challengesData, isLoading } = useGetAllChallenges();
  const createMutation = useCreateChallenge();
  const updateMutation = useUpdateChallenge();
  const deleteMutation = useDeleteChallenge();

  const activeChallenges = challengesData || [];

  const handleOpenModal = (challenge = null) => {
    if (challenge) {
      setEditingChallenge(challenge);
      setFormData({
        title: challenge.title || "",
        type: challenge.type || "Time-bound",
        intensity: challenge.intensity || "Moderate",
        daysLeft: challenge.daysLeft || 7,
        description: challenge.description || "",
      });
    } else {
      setEditingChallenge(null);
      setFormData({
        title: "",
        type: "Time-bound",
        intensity: "Moderate",
        daysLeft: 7,
        description: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingChallenge) {
      await updateMutation.mutateAsync({ id: editingChallenge._id, ...formData });
    } else {
      await createMutation.mutateAsync(formData);
    }
    setIsModalOpen(false);
  };

  const handleDeleteClick = (id) => {
    setDeletingChallengeId(id);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (deletingChallengeId) {
      await deleteMutation.mutateAsync(deletingChallengeId);
      setIsDeleteModalOpen(false);
      setDeletingChallengeId(null);
    }
  };

  const badges = [
    {
      id: 1,
      name: "Early Bird",
      category: "Consistency",
      criteria: "Log in before 7AM for 5 days",
      rarity: "Common",
    },
    {
      id: 2,
      name: "Iron Lung",
      category: "Cardio",
      criteria: "Complete 10 HIT sessions",
      rarity: "Epic",
    },
    {
      id: 3,
      name: "Mountain Mover",
      category: "Strength",
      criteria: "Lift total 10,000kg in a month",
      rarity: "Legendary",
    },
    {
      id: 4,
      name: "Social Butterfly",
      category: "Community",
      criteria: "Comment on 50 community posts",
      rarity: "Rare",
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
            <Star className="h-4 w-4" /> Gamification Engine
          </div>
          <h1 className="text-3xl font-black tracking-tight">
            Challenges & Rewards
          </h1>
        </div>
        <div className="flex gap-2 bg-secondary/50 p-1 rounded-xl">
          <button
            onClick={() => setView("challenges")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all",
              view === "challenges"
                ? "bg-primary text-primary-foreground shadow-lg"
                : "text-muted-foreground",
            )}
          >
            Challenges
          </button>
          <button
            onClick={() => setView("badges")}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all",
              view === "badges"
                ? "bg-primary text-primary-foreground shadow-lg"
                : "text-muted-foreground",
            )}
          >
            Badges & Levels
          </button>
        </div>
      </div>

      {view === "challenges" ? (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
              Active Events{" "}
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                {activeChallenges.length}
              </span>
            </h2>
            <Button size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => handleOpenModal()}>
              Create Challenge
            </Button>
          </div>

          {isLoading ? (
            <div className="h-48 flex items-center justify-center rounded-2xl border border-border/50 bg-card/30">
              <Loader fullScreen={false} />
            </div>
          ) : activeChallenges.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border/50 bg-secondary/5 gap-4">
              <Trophy className="h-12 w-12 text-muted-foreground/30" />
              <p className="text-muted-foreground font-medium">No challenges found. Create one to start!</p>
              <Button variant="outline" size="sm" onClick={() => handleOpenModal()}>Add First Challenge</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {activeChallenges.map((challenge, i) => (
                  <motion.div
                    key={challenge._id || challenge.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Card className="border-border/50 bg-card/60 backdrop-blur-xl relative overflow-hidden group hover:border-primary/40 transition-all duration-500">
                      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Trophy className="h-20 w-20 text-primary" />
                      </div>
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                            {challenge.type}
                          </span>
                          <div className="flex items-center gap-1 text-[10px] text-muted-foreground font-black uppercase tracking-tighter">
                            <Clock className="h-3 w-3" strokeWidth={3} />
                            {challenge.daysLeft}d Remaining
                          </div>
                        </div>
                        <CardTitle className="text-lg font-black mt-4 tracking-tight group-hover:text-primary transition-colors">
                          {challenge.title}
                        </CardTitle>
                        <p className="text-xs text-muted-foreground line-clamp-2 mt-2 leading-relaxed font-medium">
                          {challenge.description}
                        </p>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center gap-4 py-3 border-y border-border/50">
                            <div className="flex-1">
                              <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">
                                Participants
                              </p>
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-blue-500" />
                                <span className="text-sm font-black tracking-tighter">
                                  {challenge.participants?.toLocaleString() || 0}
                                </span>
                              </div>
                            </div>
                            <div className="flex-1 border-l border-border/50 pl-4">
                              <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">
                                Intensity
                              </p>
                              <div className="flex items-center gap-2">
                                <Zap
                                  className={cn(
                                    "h-4 w-4",
                                    challenge.intensity === "High"
                                      ? "text-red-500"
                                      : "text-green-500",
                                  )}
                                />
                                <span className="text-sm font-black">
                                  {challenge.intensity}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleOpenModal(challenge)}
                              className="flex-1 py-2 rounded-lg bg-secondary hover:bg-primary hover:text-white text-xs font-bold transition-all"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteClick(challenge._id || challenge.id)}
                              className="px-3 py-2 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-black tracking-tight">
              Ecosystem Badges
            </h2>
            <Button size="sm" icon={<Plus className="w-4 h-4" />}>
              Design New Badge
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {badges.map((badge, i) => (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="border-border/50 bg-card/60 rounded-2xl p-6 text-center group hover:bg-secondary/20 transition-all border-b-4 border-b-transparent hover:border-b-primary shadow-xl shadow-black/5">
                  <div
                    className={cn(
                      "h-20 w-20 rounded-full mx-auto mb-6 flex items-center justify-center shadow-inner relative z-10",
                      badge.rarity === "Legendary"
                        ? "bg-linear-to-br from-yellow-400 to-orange-600 shadow-yellow-500/20"
                        : badge.rarity === "Epic"
                          ? "bg-linear-to-br from-purple-500 to-blue-600 shadow-purple-500/20"
                          : badge.rarity === "Rare"
                            ? "bg-linear-to-br from-blue-400 to-indigo-600 shadow-blue-500/20"
                            : "bg-linear-to-br from-slate-400 to-slate-600 shadow-slate-500/20",
                    )}
                  >
                    <Award className="h-10 w-10 text-white drop-shadow-lg" />
                    <div className="absolute inset-0 bg-white/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-base font-black tracking-tight">
                      {badge.name}
                    </h4>
                    <p className="text-[10px] font-black uppercase text-primary tracking-widest">
                      {badge.rarity}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border/50 text-xs font-medium text-muted-foreground leading-relaxed">
                    {badge.criteria}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Challenge Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingChallenge ? "Edit Challenge" : "Create New Challenge"}
        description={editingChallenge ? "Modify the parameters of this challenge." : "Define a new event for the community."}
      >
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <InputGroup
            label="Challenge Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g. 7-Day Core Blast"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 focus-within:text-primary transition-colors">
              <label className="text-xs font-black uppercase tracking-widest ml-1">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full h-12 px-4 rounded-xl border border-border/50 bg-card/50 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="Time-bound">Time-bound</option>
                <option value="Daily Goal">Daily Goal</option>
                <option value="Task-based">Task-based</option>
                <option value="Community">Community</option>
              </select>
            </div>
            <div className="space-y-1.5 focus-within:text-primary transition-colors">
              <label className="text-xs font-black uppercase tracking-widest ml-1">Intensity</label>
              <select
                value={formData.intensity}
                onChange={(e) => setFormData({ ...formData, intensity: e.target.value })}
                className="w-full h-12 px-4 rounded-xl border border-border/50 bg-card/50 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="Low">Low</option>
                <option value="Moderate">Moderate</option>
                <option value="High">High</option>
                <option value="Elite">Elite</option>
              </select>
            </div>
          </div>
          <InputGroup
            label="Days Remaining"
            type="number"
            value={formData.daysLeft}
            onChange={(e) => setFormData({ ...formData, daysLeft: parseInt(e.target.value) })}
            placeholder="7"
          />
          <div className="space-y-1.5 focus-within:text-primary transition-colors">
            <label className="text-xs font-black uppercase tracking-widest ml-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full min-h-[100px] p-4 rounded-xl border border-border/50 bg-card/50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="Tell users what they need to achieve..."
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)} className="flex-1">Cancel</Button>
            <Button type="submit" className="flex-1" loading={createMutation.isPending || updateMutation.isPending}>
              {editingChallenge ? "Update Event" : "Launch Challenge"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Cancel Event?"
        description="Are you sure you want to delete this challenge? All participant progress for this specific event will be removed."
        maxWidth="max-w-sm"
      >
        <div className="p-6 flex gap-3">
          <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)} className="flex-1">Keep it</Button>
          <Button variant="danger" onClick={confirmDelete} className="flex-1" loading={deleteMutation.isPending}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
};

export default ChallengesManagementPage;
