import DashboardSidebar from "@/components/modules/dashboard/layout/DashboardSidebar";
import DashboardTopBar from "@/components/modules/dashboard/layout/DashboardTopBar";

export default function DashboardLayout({ children }) {
    return (
        <div className="flex h-screen overflow-hidden bg-background text-foreground">
            {/* Sidebar - Hidden on mobile by default */}
            <aside className="hidden md:block w-64 flex-shrink-0 border-r border-border bg-card/50 backdrop-blur-xl">
                <DashboardSidebar className="h-full w-full border-none" />
            </aside>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 overflow-hidden relative">
                <DashboardTopBar />

                {/* Scrollable Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 no-scrollbar">
                    <div className="max-w-7xl mx-auto w-full">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
