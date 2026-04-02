"use client";

import { useState } from "react";
import { useTrainerClients } from "@/hooks/useTrainer";
import Loader from "@/components/ui/Loader";
import { 
  Users, 
  Search,
  TrendingUp,
  Calendar,
  Flame,
  Clock,
  ArrowRight,
  Filter
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";

export default function TrainerClientsPage() {
  const { data: clientsData, isLoading } = useTrainerClients();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all"); // all, active, inactive

  if (isLoading) {
    return <Loader fullScreen={false} />;
  }

  const clients = Array.isArray(clientsData) ? clientsData : [];

  // Filter clients
  const filteredClients = clients.filter((client) => {
    const matchesSearch = client.name
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
    
    if (filterStatus === "active") {
      return matchesSearch && client.stats.totalWorkouts > 0;
    } else if (filterStatus === "inactive") {
      return matchesSearch && client.stats.totalWorkouts === 0;
    }
    
    return matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-5 duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-bold text-foreground flex items-center gap-2">
            <Users className="w-8 h-8 text-primary" />
            My Clients
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage and track your clients&apos; progress
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Total:</span>
          <span className="font-bold text-foreground">{clients.length} clients</span>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search clients by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2 bg-secondary rounded-xl p-1 border border-border">
          <button
            onClick={() => setFilterStatus("all")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              filterStatus === "all"
                ? "bg-primary text-primary-foreground shadow-md"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilterStatus("active")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              filterStatus === "active"
                ? "bg-primary text-primary-foreground shadow-md"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setFilterStatus("inactive")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              filterStatus === "inactive"
                ? "bg-primary text-primary-foreground shadow-md"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Inactive
          </button>
        </div>
      </div>

      {/* Clients Grid */}
      {filteredClients.length === 0 ? (
        <div className="text-center py-16 bg-background border-2 border-dashed border-border rounded-xl">
          <Users className="w-16 h-16 mx-auto mb-4 text-muted-foreground/20" />
          <p className="text-muted-foreground font-medium">
            {searchQuery ? "No clients found" : "No clients assigned yet"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredClients.map((client) => (
            <ClientCard key={client._id} client={client} />
          ))}
        </div>
      )}
    </div>
  );
}

// Client Card Component
function ClientCard({ client }) {
  const stats = client.stats || {};
  const lastWorkout = stats.lastWorkoutDate
    ? format(new Date(stats.lastWorkoutDate), "MMM dd, yyyy")
    : "No workouts yet";

  const isActive = stats.totalWorkouts > 0;

  return (
    <Link
      href={`/dashboard/trainer/clients/${client._id}`}
      className="group block bg-background border-2 border-border/50 rounded-xl p-5 shadow-sm hover:shadow-lg hover:border-primary/50 transition-all duration-300 hover:-translate-y-1"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg border-2 border-primary/20">
            {client.name?.charAt(0).toUpperCase() || "C"}
          </div>
          <div>
            <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
              {client.name}
            </h3>
            <p className="text-xs text-muted-foreground">{client.email}</p>
          </div>
        </div>
        
        <div className={`px-2 py-1 rounded-full text-xs font-bold ${
          isActive 
            ? "bg-green-500/10 text-green-500 border border-green-500/20" 
            : "bg-muted text-muted-foreground"
        }`}>
          {isActive ? "Active" : "Inactive"}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        <div className="bg-secondary/30 rounded-lg p-2 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-primary" />
          </div>
          <p className="text-lg font-bold text-foreground">{stats.totalWorkouts || 0}</p>
          <p className="text-[10px] text-muted-foreground uppercase font-bold">Workouts</p>
        </div>
        
        <div className="bg-secondary/30 rounded-lg p-2 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Flame className="w-3 h-3 text-accent" />
          </div>
          <p className="text-lg font-bold text-foreground">{stats.totalCalories || 0}</p>
          <p className="text-[10px] text-muted-foreground uppercase font-bold">Calories</p>
        </div>
        
        <div className="bg-secondary/30 rounded-lg p-2 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="w-3 h-3 text-foreground" />
          </div>
          <p className="text-lg font-bold text-foreground">
            {Math.round((stats.totalDuration || 0) / 60)}
          </p>
          <p className="text-[10px] text-muted-foreground uppercase font-bold">Minutes</p>
        </div>
      </div>

      {/* Last Activity */}
      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span>Last: {lastWorkout}</span>
        </div>
        <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
}
