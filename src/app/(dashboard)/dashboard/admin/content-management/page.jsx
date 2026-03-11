import React from "react";
import ContentForm from "@/components/modules/admin/ContentForm";

export const metadata = {
  title: "Content Management - Admin Dashboard",
  description: "Manage dynamic homepage content",
};

export default function ContentManagementPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-700 slide-in-from-bottom-4 pb-12">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black tracking-tight">Content Management</h1>
        <p className="text-muted-foreground text-sm font-medium">
          Update the text, images, and videos on the main public homepage in real-time.
        </p>
      </div>

      <div className="mt-8">
        <ContentForm />
      </div>
    </div>
  );
}
