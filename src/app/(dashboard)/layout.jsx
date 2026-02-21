"use client";

import { useState } from "react";
import DashboardSidebar from "@/components/modules/dashboard/layout/DashboardSidebar";
import DashboardTopBar from "@/components/modules/dashboard/layout/DashboardTopBar";
import { AnimatePresence, motion } from "motion/react";

export default function DashboardLayout({ children }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen overflow-hidden bg-background text-foreground">
            {/* Desktop Sidebar */}
            <aside className="hidden md:block w-64 flex-shrink-0 border-r border-border bg-card/50 backdrop-blur-xl">
                <DashboardSidebar className="h-full w-full border-none" />
            </aside>

            {/* Mobile Sidebar Overlay */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            className="fixed inset-0 z-40 bg-black/50 md:hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsSidebarOpen(false)}
                        />
                        {/* Drawer */}
                        <motion.aside
                            className="fixed inset-y-0 left-0 z-50 w-64 md:hidden bg-card border-r border-border"
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        >
                            <DashboardSidebar className="h-full w-full border-none" />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* Main Content Area */}
            <div className="flex flex-col flex-1 overflow-hidden relative">
                <DashboardTopBar onMenuToggle={() => setIsSidebarOpen((prev) => !prev)} />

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
