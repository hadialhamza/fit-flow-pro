import {
  DashboardStatsGrid,
  DashboardMainGrid,
} from "@/components/modules/dashboard/DashboardAnimatedSections";
import DashboardHeader from "@/components/modules/dashboard/DashboardHeader";

export const metadata = {
  title: "Dashboard — FitFlow Pro",
  description: "Your personal fitness dashboard",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700">
      {/* Header Section */}
      <DashboardHeader />

      {/* Stats Grid */}
      <DashboardStatsGrid />

      {/* Chart + Recent Activity */}
      <DashboardMainGrid />
    </div>
  );
}
