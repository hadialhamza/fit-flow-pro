"use client";

import { useState } from "react";
import { Activity, CalendarDays } from "lucide-react";
import { format, subDays, addDays } from "date-fns";
import HydrationCard from "@/components/modules/lifestyle/HydrationCard";
import SleepCard from "@/components/modules/lifestyle/SleepCard";
import { useLifestyle } from "@/hooks/useLifestyle";

import DashboardHeader from "@/components/modules/dashboard/DashboardHeader";

export default function LifestylePage() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const dateString = format(currentDate, "yyyy-MM-dd");
  const displayDate = format(currentDate, "EEEE, MMMM d");

  const { useGetDailyLifestyle } = useLifestyle();
  const { data: dailyData, isLoading } = useGetDailyLifestyle(dateString);

  const handlePrevDay = () => setCurrentDate((prev) => subDays(prev, 1));
  const handleNextDay = () => setCurrentDate((prev) => addDays(prev, 1));

  const isToday = dateString === format(new Date(), "yyyy-MM-dd");

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 max-w-7xl mx-auto">
      {/* Header Section */}
      <DashboardHeader
        icon={Activity}
        category="Lifestyle Tracking"
        title={
          <>
            Recovery <span className="text-primary">&</span> Habits
          </>
        }
        description="Track your daily water intake and monitor sleep quality to ensure optimal recovery and peak physical performance."
        rightContent={
          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Date Navigator */}
            <div className="flex items-center gap-3 bg-secondary/5 border border-border/50 rounded-xl p-1">
              <button
                onClick={handlePrevDay}
                className="px-3 py-2 rounded-lg hover:bg-background shadow-none hover:shadow-sm transition-all text-xs font-bold uppercase text-muted-foreground hover:text-foreground"
              >
                Prev
              </button>
              <div className="flex items-center gap-2 px-2 text-sm font-bold text-foreground min-w-35 justify-center">
                <CalendarDays className="w-4 h-4 text-primary" />
                {displayDate}
              </div>
              <button
                onClick={handleNextDay}
                disabled={isToday}
                className="px-3 py-2 rounded-lg hover:bg-background shadow-none hover:shadow-sm transition-all text-xs font-bold uppercase text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:hover:bg-transparent disabled:shadow-none disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        }
      />


      {/* Main Trackers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <HydrationCard
          date={dateString}
          data={dailyData}
          isLoading={isLoading}
        />

        <SleepCard date={dateString} data={dailyData} isLoading={isLoading} />
      </div>

      <div className="rounded-2xl bg-secondary/5 border border-border/50 p-6 flex items-start gap-4">
        <div className="p-3 bg-secondary/10 rounded-xl">
          <Activity className="w-6 h-6 text-secondary" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-foreground text-sm">Did you know?</h4>
          <p className="text-xs font-medium text-muted-foreground tracking-wide leading-relaxed">
            Consistent hydration and adequate high-quality sleep are the two
            most decisive factors determining muscle recovery rates outside of
            standard nutrition. Ensure your lifestyle goals align with the
            fitness program you select.
          </p>
        </div>
      </div>
    </div>
  );
}
