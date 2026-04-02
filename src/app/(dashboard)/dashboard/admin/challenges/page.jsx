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
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import Loader from "@/components/ui/Loader";
import Modal from "@/components/ui/Modal";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { useChallenge } from "@/hooks/useChallenge";
import { useBadge } from "@/hooks/useBadge";

const getChallengeImage = (type, title = "") => {
  const t = (type || title || "").toLowerCase();
  if (t.includes("workout") || t.includes("strength") || t.includes("gym") || t.includes("pushup") || t.includes("squat")) return "/images/challenges/strength.png";
  if (t.includes("cardio") || t.includes("run") || t.includes("walk") || t.includes("step") || t.includes("cycle")) return "/images/challenges/cardio.png";
  if (t.includes("water") || t.includes("hydrat") || t.includes("drink")) return "/images/challenges/hydration.png";
  if (t.includes("meal") || t.includes("food") || t.includes("diet") || t.includes("nutrition")) return "/images/challenges/nutrition.png";
  return "/images/challenges/strength.png";
};

const ChallengesManagementPage = () => {
  const [view, setView] = useState("challenges");

  // Challenge Modal & Form State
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

  // Badge Modal & Form State
  const [isBadgeModalOpen, setIsBadgeModalOpen] = useState(false);
  const [isBadgeDeleteModalOpen, setIsBadgeDeleteModalOpen] = useState(false);
  const [editingBadge, setEditingBadge] = useState(null);
  const [deletingBadgeId, setDeletingBadgeId] = useState(null);

  const [badgeFormData, setBadgeFormData] = useState({
    name: "",
    rarity: "Common",
    criteria: "",
    category: "General",
  });

  const { useGetAllChallenges, useCreateChallenge, useUpdateChallenge, useDeleteChallenge } = useChallenge();
  const { useGetAllBadges, useCreateBadge, useUpdateBadge, useDeleteBadge } = useBadge();

  // Challenge Hooks
  const { data: challengesData, isLoading: challengesLoading } = useGetAllChallenges();
  const createMutation = useCreateChallenge();
  const updateMutation = useUpdateChallenge();
  const deleteMutation = useDeleteChallenge();

  // Badge Hooks
  const { data: badgesData, isLoading: badgesLoading } = useGetAllBadges();
  const createBadgeMutation = useCreateBadge();
  const updateBadgeMutation = useUpdateBadge();
  const deleteBadgeMutation = useDeleteBadge();

  const activeChallenges = challengesData || [];
  const activeBadges = badgesData || [];

  // Challenge Handlers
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

  // Badge Handlers
  const handleOpenBadgeModal = (badge = null) => {
    if (badge) {
      setEditingBadge(badge);
      setBadgeFormData({
        name: badge.name || "",
        rarity: badge.rarity || "Common",
        criteria: typeof badge.criteria === "object" ? JSON.stringify(badge.criteria) : (badge.criteria || ""),
        category: badge.category || "General",
      });
    } else {
      setEditingBadge(null);
      setBadgeFormData({
        name: "",
        rarity: "Common",
        criteria: "",
        category: "General",
      });
    }
    setIsBadgeModalOpen(true);
  };

  const handleBadgeSubmit = async (e) => {
    e.preventDefault();
    if (editingBadge) {
      await updateBadgeMutation.mutateAsync({ id: editingBadge._id, ...badgeFormData });
    } else {
      await createBadgeMutation.mutateAsync(badgeFormData);
    }
    setIsBadgeModalOpen(false);
  };

  const handleDeleteBadgeClick = (id) => {
    setDeletingBadgeId(id);
    setIsBadgeDeleteModalOpen(true);
  };

  const confirmBadgeDelete = async () => {
    if (deletingBadgeId) {
      await deleteBadgeMutation.mutateAsync(deletingBadgeId);
      setIsBadgeDeleteModalOpen(false);
      setDeletingBadgeId(null);
    }
  };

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

          {challengesLoading ? (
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
                    key={challenge._id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Card
                      padding="none"
                      animate={false}
                      className="relative group h-full overflow-hidden bg-background/50 border-white/10 dark:border-white/5 shadow-sm transition-shadow duration-300"
                    >
                      {/* Background Image with Overlay */}
                      <div className="absolute inset-0 z-0">
                        <Image
                          src={getChallengeImage(challenge.type, challenge.title)}
                          alt={challenge.title}
                          fill
                          className="object-cover opacity-30 group-hover:opacity-50 transition-opacity duration-500"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-background via-background/80 to-transparent z-1" />
                      </div>

                      <div className="relative z-10 p-5 h-full flex flex-col">
                        <CardHeader className="pb-2 mb-0">
                          <div className="flex justify-between items-start mb-3">
                            <div className="p-2.5 rounded-xl bg-primary text-primary-foreground border border-primary/20 shadow-md">
                              <Zap size={18} />
                            </div>
                            <div className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-primary/10 text-primary border border-primary/30 shadow-sm">
                              {challenge.type}
                            </div>
                          </div>
                          <CardTitle className="text-xl font-black uppercase tracking-tighter leading-tight drop-shadow-md group-hover:text-primary transition-colors">
                            {challenge.title}
                          </CardTitle>
                          <p className="text-xs text-muted-foreground/90 font-medium line-clamp-2 mt-2 min-h-8">
                            {challenge.description}
                          </p>
                        </CardHeader>

                        <CardContent className="flex-1 flex flex-col justify-between pt-4">
                          <div className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-wider mb-6">
                            <div className="flex items-center gap-2 text-foreground/80">
                              <div className="w-8 h-8 rounded-full bg-background/50 flex items-center justify-center border border-white/10">
                                <Users size={14} className="text-primary" />
                              </div>
                              <div>
                                <p className="text-foreground leading-none">{challenge.participants || 0}</p>
                                <p className="text-[9px] text-muted-foreground mt-0.5 whitespace-nowrap">Joined</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 text-foreground/80">
                              <div className="w-8 h-8 rounded-full bg-background/50 flex items-center justify-center border border-white/10">
                                <Clock size={14} className="text-primary" />
                              </div>
                              <div>
                                <p className="text-foreground leading-none">
                                  {challenge.daysLeft} Days
                                </p>
                                <p className="text-[9px] text-muted-foreground mt-0.5 whitespace-nowrap">Remaining</p>
                              </div>
                            </div>
                          </div>

                          <div className="flex gap-2 mt-auto">
                            <Button
                              variant="secondary"
                              size="sm"
                              icon={<MoreHorizontal className="w-4 h-4" />}
                              onClick={() => handleOpenModal(challenge)}
                              className="flex-1 font-black uppercase text-[10px] tracking-widest h-10"
                            >
                              Edit Event
                            </Button>
                            <button
                              onClick={() => handleDeleteClick(challenge._id)}
                              className="w-10 h-10 flex items-center justify-center rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all border border-red-500/20"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </CardContent>
                      </div>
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
            <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
              Ecosystem Badges{" "}
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                {activeBadges.length}
              </span>
            </h2>
            <Button size="sm" icon={<Plus className="w-4 h-4" />} onClick={() => handleOpenBadgeModal()}>
              Design New Badge
            </Button>
          </div>

          {badgesLoading ? (
            <div className="h-48 flex items-center justify-center rounded-2xl border border-border/50 bg-card/30">
              <Loader fullScreen={false} />
            </div>
          ) : activeBadges.length === 0 ? (
            <div className="h-64 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-border/50 bg-secondary/5 gap-4">
              <Medal className="h-12 w-12 text-muted-foreground/30" />
              <p className="text-muted-foreground font-medium">No badges found. Start designing!</p>
              <Button variant="outline" size="sm" onClick={() => handleOpenBadgeModal()}>Add First Badge</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <AnimatePresence>
                {activeBadges.map((badge, i) => (
                  <motion.div
                    key={badge._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Card className="border-border/50 bg-card/60 rounded-2xl p-6 text-center group hover:bg-secondary/20 transition-all border-b-4 border-b-transparent hover:border-b-primary shadow-xl shadow-black/5 relative overflow-hidden">
                      <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleOpenBadgeModal(badge)}
                          className="p-1.5 rounded-md bg-secondary hover:bg-primary hover:text-white transition-colors"
                        >
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteBadgeClick(badge._id)}
                          className="p-1.5 rounded-md bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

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
                        <h4 className="text-base font-black tracking-tight line-clamp-1">
                          {badge.name}
                        </h4>
                        <div className="flex flex-col gap-0.5">
                          <p className="text-[10px] font-black uppercase text-primary tracking-widest">
                            {badge.rarity}
                          </p>
                          <p className="text-[9px] font-bold text-muted-foreground tracking-tighter uppercase">
                            {badge.category}
                          </p>
                        </div>
                      </div>
                      <div className="mt-4 pt-4 border-t border-border/50 text-xs font-medium text-muted-foreground leading-relaxed min-h-[3rem]">
                        {typeof badge.criteria === "object" && badge.criteria !== null
                          ? `Goal: ${badge.criteria.threshold || 0} ${badge.criteria.type || "Units"}`
                          : badge.criteria || "No criteria specified"}
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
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
            <Button type="submit" className="flex-1" isLoading={createMutation.isPending || updateMutation.isPending}>
              {editingChallenge ? "Update Event" : "Launch Challenge"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Challenge Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Cancel Event?"
        description="Are you sure you want to delete this challenge? All participant progress for this specific event will be removed."
        maxWidth="max-w-sm"
      >
        <div className="p-6 flex gap-3">
          <Button variant="outline" onClick={() => setIsDeleteModalOpen(false)} className="flex-1">Keep it</Button>
          <Button variant="danger" onClick={confirmDelete} className="flex-1" isLoading={deleteMutation.isPending}>Delete</Button>
        </div>
      </Modal>

      {/* Badge Modal */}
      <Modal
        isOpen={isBadgeModalOpen}
        onClose={() => setIsBadgeModalOpen(false)}
        title={editingBadge ? "Edit Badge" : "Design New Badge"}
        description={editingBadge ? "Customize the details of this badge." : "Define an achievement to reward your users."}
      >
        <form onSubmit={handleBadgeSubmit} className="p-6 space-y-4">
          <InputGroup
            label="Badge Name"
            value={badgeFormData.name}
            onChange={(e) => setBadgeFormData({ ...badgeFormData, name: e.target.value })}
            placeholder="e.g. Iron Lung"
            required
          />
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5 focus-within:text-primary transition-colors">
              <label className="text-xs font-black uppercase tracking-widest ml-1">Rarity</label>
              <select
                value={badgeFormData.rarity}
                onChange={(e) => setBadgeFormData({ ...badgeFormData, rarity: e.target.value })}
                className="w-full h-12 px-4 rounded-xl border border-border/50 bg-card/50 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="Common">Common</option>
                <option value="Rare">Rare</option>
                <option value="Epic">Epic</option>
                <option value="Legendary">Legendary</option>
              </select>
            </div>
            <div className="space-y-1.5 focus-within:text-primary transition-colors">
              <label className="text-xs font-black uppercase tracking-widest ml-1">Category</label>
              <select
                value={badgeFormData.category}
                onChange={(e) => setBadgeFormData({ ...badgeFormData, category: e.target.value })}
                className="w-full h-12 px-4 rounded-xl border border-border/50 bg-card/50 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="General">General</option>
                <option value="Strength">Strength</option>
                <option value="Cardio">Cardio</option>
                <option value="Consistency">Consistency</option>
                <option value="Community">Community</option>
              </select>
            </div>
          </div>
          <div className="space-y-1.5 focus-within:text-primary transition-colors">
            <label className="text-xs font-black uppercase tracking-widest ml-1">Criteria / Requirement</label>
            <textarea
              value={badgeFormData.criteria}
              onChange={(e) => setBadgeFormData({ ...badgeFormData, criteria: e.target.value })}
              className="w-full min-h-[100px] p-4 rounded-xl border border-border/50 bg-card/50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/50"
              placeholder="e.g. Complete 10 HIIT sessions to earn this badge..."
              required
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="outline" type="button" onClick={() => setIsBadgeModalOpen(false)} className="flex-1">Cancel</Button>
            <Button type="submit" className="flex-1" isLoading={createBadgeMutation.isPending || updateBadgeMutation.isPending}>
              {editingBadge ? "Update Badge" : "Forge Badge"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Badge Confirmation Modal */}
      <Modal
        isOpen={isBadgeDeleteModalOpen}
        onClose={() => setIsBadgeDeleteModalOpen(false)}
        title="Destroy Badge?"
        description="Are you sure you want to delete this badge? Users who have earned it will lose it from their profile."
        maxWidth="max-w-sm"
      >
        <div className="p-6 flex gap-3">
          <Button variant="outline" onClick={() => setIsBadgeDeleteModalOpen(false)} className="flex-1">Keep it</Button>
          <Button variant="danger" onClick={confirmBadgeDelete} className="flex-1" isLoading={deleteBadgeMutation.isPending}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
};

export default ChallengesManagementPage;
