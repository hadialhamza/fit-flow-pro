"use client";

import { useState } from "react";
import { useTrainerSchedule } from "@/hooks/useTrainer";
import Loader from "@/components/ui/Loader";
import { Calendar, Clock, User, Plus, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { format, addDays, startOfWeek, endOfWeek } from "date-fns";

export default function TrainerSchedulePage() {
  const [dateRange, setDateRange] = useState({
    startDate: startOfWeek(new Date()).toISOString(),
    endDate: endOfWeek(addDays(new Date(), 30)).toISOString(),
  });

  const { data, isLoading } = useTrainerSchedule(dateRange);

  if (isLoading) {
    return <Loader fullScreen={false} />;
  }

  const sessions = data?.data || [];

  // Group sessions by date
  const sessionsByDate = sessions.reduce((acc, session) => {
    const date = format(new Date(session.sessionDate), "yyyy-MM-dd");
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(session);
    return acc;
  }, {});

  const dates = Object.keys(sessionsByDate).sort();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground flex items-center gap-2">
            <Calendar className="w-8 h-8 text-primary" />
            Training Schedule
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your training sessions and appointments
          </p>
        </div>

        <button className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-bold hover:bg-primary/90 transition-all">
          <Plus className="w-4 h-4" />
          New Session
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-background border-2 border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary border-2 border-primary/20 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{sessions.length}</p>
              <p className="text-xs text-muted-foreground uppercase font-bold">Total Sessions</p>
            </div>
          </div>
        </div>

        <div className="bg-background border-2 border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-green-500/10 text-green-500 border-2 border-green-500/20 flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {sessions.filter((s) => s.status === "completed").length}
              </p>
              <p className="text-xs text-muted-foreground uppercase font-bold">Completed</p>
            </div>
          </div>
        </div>

        <div className="bg-background border-2 border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent border-2 border-accent/20 flex items-center justify-center">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {sessions.filter((s) => s.status === "scheduled").length}
              </p>
              <p className="text-xs text-muted-foreground uppercase font-bold">Upcoming</p>
            </div>
          </div>
        </div>
      </div>

      {/* Sessions Timeline */}
      {dates.length === 0 ? (
        <div className="text-center py-16 bg-background border-2 border-dashed border-border rounded-xl">
          <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground/20" />
          <p className="text-muted-foreground font-medium">No sessions scheduled</p>
          <p className="text-sm text-muted-foreground mt-2">
            Create your first training session to get started
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {dates.map((date) => (
            <div key={date} className="space-y-3">
              <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                {format(new Date(date), "EEEE, MMMM dd, yyyy")}
              </h2>
              <div className="space-y-3">
                {sessionsByDate[date].map((session) => (
                  <SessionCard key={session._id} session={session} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Session Card Component
function SessionCard({ session }) {
  const statusConfig = {
    scheduled: {
      color: "bg-blue-500/10 text-blue-500 border-blue-500/20",
      icon: <AlertCircle className="w-4 h-4" />,
      label: "Scheduled",
    },
    completed: {
      color: "bg-green-500/10 text-green-500 border-green-500/20",
      icon: <CheckCircle className="w-4 h-4" />,
      label: "Completed",
    },
    cancelled: {
      color: "bg-red-500/10 text-red-500 border-red-500/20",
      icon: <XCircle className="w-4 h-4" />,
      label: "Cancelled",
    },
  };

  const status = statusConfig[session.status] || statusConfig.scheduled;

  return (
    <div className="bg-background border-2 border-border rounded-xl p-5 hover:border-primary/50 transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold border-2 border-primary/20">
            {session.clientName?.charAt(0).toUpperCase() || "?"}
          </div>
          <div>
            <h3 className="font-bold text-foreground">{session.clientName || "No client"}</h3>
            <p className="text-sm text-muted-foreground">{session.clientEmail}</p>
          </div>
        </div>

        <div className={`px-3 py-1 rounded-full text-xs font-bold border-2 flex items-center gap-1 ${status.color}`}>
          {status.icon}
          {status.label}
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          {format(new Date(session.sessionDate), "hh:mm a")}
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          {session.duration} minutes
        </div>
        {session.type && (
          <div className="px-2 py-1 bg-secondary rounded-md text-xs font-bold">
            {session.type}
          </div>
        )}
      </div>

      {session.notes && (
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-sm text-muted-foreground">{session.notes}</p>
        </div>
      )}
    </div>
  );
}
