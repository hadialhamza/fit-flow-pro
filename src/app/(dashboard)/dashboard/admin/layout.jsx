"use client";

import AdminProtectedRoute from "@/components/modules/admin/AdminProtectedRoute";

export default function AdminLayout({ children }) {
    return (
        <AdminProtectedRoute>
            <div className="space-y-6">
                {children}
            </div>
        </AdminProtectedRoute>
    );
}
