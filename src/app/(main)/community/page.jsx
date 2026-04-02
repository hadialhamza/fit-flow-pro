"use client";

import React from "react";
import TransformationFeed from "@/components/modules/community/TransformationFeed";
import Leaderboard from "@/components/modules/community/Leaderboard";
import PublicStreaks from "@/components/modules/community/PublicStreaks";
import PageHeader from "@/app/(main)/_components/PageHeader";
export default function CommunityPage() {
  return (
    <div className="bg-zinc-50 dark:bg-black min-h-screen pb-20">
      {/* Reusable Page Header */}
      <PageHeader
        title="FitFlow Community"
        imageSrc="/assets/page/community-page.svg"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <PublicStreaks />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Feed */}
          <div className="lg:col-span-8 order-2 lg:order-1">
            <div className="flex items-center gap-3 mb-8 px-2">
              <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">
                Transformation Wall
              </h2>
              <div className="h-0.5 flex-1 bg-linear-to-r from-zinc-200 dark:from-zinc-800 to-transparent" />
            </div>
            <TransformationFeed />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 order-1 lg:order-2 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-8 px-2">
              <h2 className="text-2xl font-black text-zinc-900 dark:text-white uppercase tracking-tight">
                Leaderboard
              </h2>
              <div className="h-0.5 flex-1 bg-linear-to-r from-zinc-200 dark:from-zinc-800 to-transparent" />
            </div>
            <Leaderboard />

            {/* Extra sidebar cards could go here */}
            <div className="mt-8 bg-black dark:bg-white rounded-4xl p-8 text-white dark:text-black shadow-xl">
              <h4 className="text-xl font-black mb-3 leading-tight uppercase">
                Ready to join the elite?
              </h4>
              <p className="text-sm text-zinc-400 dark:text-zinc-500 font-medium mb-6">
                Consistency is the key to unlocking your true potential. Log
                your workouts and meals daily!
              </p>
              <button className="w-full bg-primary hover:bg-primary/90 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-primary/30">
                VIEW PLANS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
