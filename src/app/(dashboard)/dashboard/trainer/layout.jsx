"use client";

import TrainerProtectedRoute from "@/components/modules/trainer/TrainerProtectedRoute";

export default function TrainerLayout({ children }) {
    return (
        <TrainerProtectedRoute>
            <div className="space-y-6">
                {children}
            </div>
        </TrainerProtectedRoute>
    );
}
