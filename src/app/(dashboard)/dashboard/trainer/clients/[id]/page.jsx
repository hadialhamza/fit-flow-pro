"use client";

import { useParams } from "next/navigation";
import { useClientDetails } from "@/hooks/useTrainer";
import Loader from "@/components/ui/Loader";
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Calendar,
  TrendingUp,
  Flame,
  Clock,
  Activity,
  Apple
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import ClientWorkoutChart from "@/components/modules/trainer/ClientWorkoutChart";
import ClientNutritionList from "@/components/modules/trainer/ClientNutritionList";

export default function ClientDetailsPage() {
  const params = useParams();
  const clientId = params.id;
  const { data, isLoading } = useClientDetails(clientId);

  if (isLoading) {
    return <Loader fullScreen={false} />;
  }

  const client = data?.data?.client;
  const workouts = data?.data?.workouts || [];
  const dailyData = data?.data?.dailyData || [];
  const nutritionData = data?.data?.nutritionData || [];

  if (!client) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Client not found</p>
      </div>
    );
  }

  // Calculate stats
  const totalWorkouts = workouts.length;
  const totalCalories = workouts.reduce((sum, w) => sum + (Number(w.calories) || 0), 0);
  const totalDuration = workouts.reduce((sum, w) => sum + (Number(w.duration) || 0), 0);
  const avgCalories = totalWorkouts > 0 ? Math.round(totalCalories / totalWorkouts) : 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
      {/* Back Button */}
      <Link
        href="/dashboard/trainer/clients"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Clients
      </Link>

      {/* Client Header */}
      <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background border-2 border-border rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-3xl border-4 border-primary/30">
            {client.name?.charAt(0).toUpperCase() || "C"}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
              {client.name}
            </h1>
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {client.email}
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Joined {format(new Date(client.createdAt), "MMM dd, yyyy")}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          icon={<TrendingUp className="w-5 h-5" />}
          label="Total Workouts"
          value={totalWorkouts}
          color="primary"
        />
        <StatCard
          icon={<Flame className="w-5 h-5" />}
          label="Total Calories"
          value={`${totalCalories} kcal`}
          color="accent"
        />
        <StatCard
          icon={<Clock className="w-5 h-5" />}
          label="Total Duration"
          value={`${Math.round(totalDuration / 60)} min`}
          color="foreground"
        />
        <StatCard
          icon={<Activity className="w-5 h-5" />}
          label="Avg Calories"
          value={`${avgCalories} kcal`}
          color="primary"
        />
      </div>

      {/* Workout Progress Chart */}
      <div className="bg-background border-2 border-border rounded-xl p-6">
        <h2 className="text-xl font-heading font-bold text-foreground mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Workout Progress (Last 30 Days)
        </h2>
        <ClientWorkoutChart data={dailyData} />
      </div>

      {/* Recent Workouts & Nutrition */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Workouts */}
        <div className="bg-background border-2 border-border rounded-xl p-6">
          <h2 className="text-xl font-heading font-bold text-foreground mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary" />
            Recent Workouts
          </h2>
          {workouts.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No workouts yet</p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {workouts.slice(0, 10).map((workout) => (
                <div
                  key={workout._id}
                  className="bg-secondary/30 rounded-lg p-4 border border-border/50"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold text-foreground">{workout.exerciseName}</h3>
                    <span className="text-xs text-muted-foreground">
                      {format(new Date(workout.workoutDate), "MMM dd")}
                    </span>
                  </div>
                  <div className="flex gap-4 text-sm text-muted-foreground">
                    <span>{workout.sets} sets × {workout.reps} reps</span>
                    <span>•</span>
                    <span>{Number(workout.calories) || 0} kcal</span>
                    <span>•</span>
                    <span>{Number(workout.duration) || 0} sec</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Nutrition Tracking */}
        <div className="bg-background border-2 border-border rounded-xl p-6">
          <h2 className="text-xl font-heading font-bold text-foreground mb-4 flex items-center gap-2">
            <Apple className="w-5 h-5 text-accent" />
            Nutrition Tracking
          </h2>
          <ClientNutritionList data={nutritionData} />
        </div>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({ icon, label, value, color }) {
  const colorClasses = {
    primary: "bg-primary/10 text-primary border-primary/20",
    accent: "bg-accent/10 text-accent border-accent/20",
    foreground: "bg-secondary/30 text-foreground border-border",
  };

  return (
    <div className="bg-background border-2 border-border rounded-xl p-5">
      <div className={`w-10 h-10 rounded-lg ${colorClasses[color]} border-2 flex items-center justify-center mb-3`}>
        {icon}
      </div>
      <p className="text-2xl font-bold text-foreground mb-1">{value}</p>
      <p className="text-xs text-muted-foreground uppercase font-bold">{label}</p>
    </div>
  );
}
