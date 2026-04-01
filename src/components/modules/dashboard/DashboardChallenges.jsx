"use client";

import React from "react";
import { useChallenge } from "@/hooks/useChallenge";
import ChallengeCard from "./ChallengeCard";
import Loader from "@/components/ui/Loader";
import { Trophy } from "lucide-react";

export default function DashboardChallenges() {
  const { useGetAllChallenges, useGetMyChallenges, useJoinChallenge } = useChallenge();
  
  const { data: allChallenges, isLoading: loadingAll } = useGetAllChallenges();
  const { data: myParticipations, isLoading: loadingMy } = useGetMyChallenges();
  const { mutate: joinChallenge, isLoading: isJoining } = useJoinChallenge();

  if (loadingAll || loadingMy) {
    return (
      <div className="h-48 flex items-center justify-center">
        <Loader fullScreen={false} />
      </div>
    );
  }

  // Handle case where no challenges exist
  if (!allChallenges || allChallenges.length === 0) {
    return null;
  }

  // Sort challenges: Active Joined first, then Not Joined, then Completed (limit to 3 or 4)
  const sortedChallenges = [...allChallenges].sort((a, b) => {
     const pA = myParticipations?.find(p => p.challengeId === (a._id || a.id));
     const pB = myParticipations?.find(p => p.challengeId === (b._id || b.id));
     
     if (pA && !pB) return -1;
     if (!pA && pB) return 1;
     return 0;
  }).slice(0, 4);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-black italic uppercase tracking-tighter text-foreground flex items-center gap-2">
          <Trophy className="text-primary w-5 h-5" />
          Active Challenges
        </h2>
        <span className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest bg-secondary/20 px-2 py-0.5 rounded-full">
          Featured
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {sortedChallenges.map((challenge) => {
          const participation = myParticipations?.find(
            (p) => (p.challengeId === challenge._id || p.challengeId === challenge.id)
          );
          return (
            <ChallengeCard
              key={challenge._id || challenge.id}
              challenge={challenge}
              participation={participation}
              onJoin={joinChallenge}
              isJoining={isJoining}
            />
          );
        })}
      </div>
    </div>
  );
}
