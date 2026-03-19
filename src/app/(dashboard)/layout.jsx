import DashboardShell from "@/components/modules/dashboard/layout/DashboardShell";

export const metadata = {
  title: "Dashboard - FitFlow Pro",
  description: "Manage your fitness goals.",
};

export default function DashboardLayout({ children }) {
  return <DashboardShell>{children}</DashboardShell>;
}
