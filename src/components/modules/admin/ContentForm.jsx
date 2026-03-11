"use client";

import React, { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/lib/axios";
import { customToast } from "@/components/ui/customToast";
import { CldUploadWidget } from "next-cloudinary";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";
import { Image as ImageIcon, Video, Save, UploadCloud } from "lucide-react";

// API Helpers
const getHomepageContent = async () => {
  const { data } = await axiosInstance.get("/content");
  return data?.data || {};
};

const updateHomepageContent = async (contentData) => {
  const { data } = await axiosInstance.put("/content", contentData);
  return data;
};

import Image from "next/image";

// Inner form component to manage state without useEffect
function ContentFormInner({ initialData }) {
  const queryClient = useQueryClient();
  
  const mutation = useMutation({
    mutationFn: updateHomepageContent,
    onSuccess: () => {
      queryClient.invalidateQueries(["homepageContent"]);
      customToast.success("Homepage content updated successfully!");
    },
    onError: (err) => {
      customToast.error("Failed to update content: " + (err?.response?.data?.message || err.message));
    },
  });

  const [formData, setFormData] = useState({
    heroSection: initialData?.heroSection || {
      title: "",
      subtitle: "",
      mediaUrl: "",
      mediaType: "image",
    },
    aboutSection: initialData?.aboutSection || {
      tag: "ABOUT FITFLOW PRO",
      title: "Empower Your Fitness Journey With Us",
      subtitle: "FitFlow Pro is more than just a tracking app. We provide the tools, insights, and community you need to sculpt the body you want and achieve your ultimate health goals.",
      imageUrl: "",
    },
    statsSection: initialData?.statsSection || {
      tag: "Global Reach",
      title: "Numbers speaking for themselves",
      subtitle: "Gymat has built a strong community over the years. Join thousands of users transforming their lives with our intelligent fitness ecosystem, modern equipment, and expert trainers.",
      backgroundImageUrl: "",
    }
  });

  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleUploadSuccess = (section, field, typeField = null) => (result) => {
    if (result.event === "success") {
      const isVideo = result.info.resource_type === "video";
      setFormData((prev) => ({
        ...prev,
        [section]: {
          ...prev[section],
          [field]: result.info.secure_url,
          ...(typeField ? { [typeField]: isVideo ? "video" : "image" } : {}),
        },
      }));
      customToast.success("Media uploaded successfully. Save to apply.");
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate(formData);
      }}
      className="space-y-8"
    >
      {/* --- HERO SECTION --- */}
      <Card className="border-border/50 bg-card/60 backdrop-blur-xl group overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-primary/5">
        <CardHeader className="border-b border-border/50 bg-muted/20">
          <CardTitle className="tracking-tight text-xl font-black">Hero Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Main Title</label>
              <input
                type="text"
                value={formData.heroSection.title}
                onChange={(e) => handleChange("heroSection", "title", e.target.value)}
                placeholder="Enter hero title..."
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Subtitle</label>
              <textarea
                value={formData.heroSection.subtitle}
                onChange={(e) => handleChange("heroSection", "subtitle", e.target.value)}
                placeholder="Enter hero subtitle..."
                className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring min-h-[80px]"
                required
              />
            </div>
            <div className="space-y-4 pt-4 border-t border-border/50">
              <label className="text-sm font-bold text-foreground">Background Media</label>
              {formData.heroSection.mediaUrl && (
                <div className="relative w-full max-w-md aspect-video rounded-xl overflow-hidden border border-border/50 bg-muted/30">
                  {formData.heroSection.mediaType === "video" ? (
                    <video src={formData.heroSection.mediaUrl} className="w-full h-full object-cover" muted loop autoPlay playsInline />
                  ) : (
                    <Image src={formData.heroSection.mediaUrl} alt="Hero Media" fill className="object-cover" unoptimized />
                  )}
                  <div className="absolute top-2 right-2 bg-background/80 backdrop-blur px-2 py-1 rounded-md text-xs font-bold uppercase tracking-widest flex items-center gap-1 border border-border/50 shadow-sm">
                    {formData.heroSection.mediaType === "video" ? <Video className="w-3 h-3 text-primary" /> : <ImageIcon className="w-3 h-3 text-primary" />}
                    {formData.heroSection.mediaType}
                  </div>
                </div>
              )}
              <CldUploadWidget 
                uploadPreset="ml_default" 
                onSuccess={handleUploadSuccess("heroSection", "mediaUrl", "mediaType")}
                options={{ multiple: false, maxFiles: 1, resourceType: "auto" }}
              >
                {({ open }) => (
                  <Button type="button" variant="outline" onClick={(e) => { e.preventDefault(); open(); }} className="flex items-center gap-2">
                    <UploadCloud className="w-4 h-4" /> Upload New Image / Video
                  </Button>
                )}
              </CldUploadWidget>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* --- ABOUT SECTION --- */}
      <Card className="border-border/50 bg-card/60 backdrop-blur-xl group overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-primary/5">
        <CardHeader className="border-b border-border/50 bg-muted/20">
          <CardTitle className="tracking-tight text-xl font-black">About Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Tag / Badge</label>
              <input type="text" value={formData.aboutSection.tag} onChange={(e) => handleChange("aboutSection", "tag", e.target.value)} className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Title</label>
              <input type="text" value={formData.aboutSection.title} onChange={(e) => handleChange("aboutSection", "title", e.target.value)} className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Description / Subtitle</label>
              <textarea value={formData.aboutSection.subtitle} onChange={(e) => handleChange("aboutSection", "subtitle", e.target.value)} className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring min-h-[80px]" />
            </div>
            <div className="space-y-4 pt-4 border-t border-border/50">
              <label className="text-sm font-bold text-foreground">Side Image</label>
              {formData.aboutSection.imageUrl && (
                <div className="relative w-full max-w-[200px] aspect-square rounded-xl overflow-hidden border border-border/50 bg-muted/30">
                  <Image src={formData.aboutSection.imageUrl} alt="About Media" fill className="object-cover" unoptimized />
                </div>
              )}
              <CldUploadWidget 
                uploadPreset="ml_default" 
                onSuccess={handleUploadSuccess("aboutSection", "imageUrl")}
                options={{ multiple: false, maxFiles: 1, resourceType: "image" }}
              >
                {({ open }) => (
                  <Button type="button" variant="outline" onClick={(e) => { e.preventDefault(); open(); }} className="flex items-center gap-2">
                    <UploadCloud className="w-4 h-4" /> Upload Image
                  </Button>
                )}
              </CldUploadWidget>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* --- STATS SECTION --- */}
      <Card className="border-border/50 bg-card/60 backdrop-blur-xl group overflow-hidden transition-all duration-500 hover:shadow-xl hover:shadow-primary/5">
        <CardHeader className="border-b border-border/50 bg-muted/20">
          <CardTitle className="tracking-tight text-xl font-black">Stats Section</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 pt-6">
          <div className="grid gap-4">
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Tag / Badge</label>
              <input type="text" value={formData.statsSection.tag} onChange={(e) => handleChange("statsSection", "tag", e.target.value)} className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Title</label>
              <input type="text" value={formData.statsSection.title} onChange={(e) => handleChange("statsSection", "title", e.target.value)} className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-foreground">Subtitle</label>
              <textarea value={formData.statsSection.subtitle} onChange={(e) => handleChange("statsSection", "subtitle", e.target.value)} className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring min-h-[80px]" />
            </div>
            <div className="space-y-4 pt-4 border-t border-border/50">
              <label className="text-sm font-bold text-foreground">Background Image</label>
              {formData.statsSection.backgroundImageUrl && (
                <div className="relative w-full max-w-md aspect-video rounded-xl overflow-hidden border border-border/50 bg-muted/30">
                  <Image src={formData.statsSection.backgroundImageUrl} alt="Stats Background" fill className="object-cover" unoptimized />
                </div>
              )}
              <CldUploadWidget 
                uploadPreset="ml_default" 
                onSuccess={handleUploadSuccess("statsSection", "backgroundImageUrl")}
                options={{ multiple: false, maxFiles: 1, resourceType: "image" }}
              >
                {({ open }) => (
                  <Button type="button" variant="outline" onClick={(e) => { e.preventDefault(); open(); }} className="flex items-center gap-2">
                    <UploadCloud className="w-4 h-4" /> Upload Background Image
                  </Button>
                )}
              </CldUploadWidget>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end pt-4 pb-8">
        <Button
          type="submit"
          disabled={mutation.isPending}
          className="flex items-center gap-2 font-bold px-8 shadow-xl shadow-primary/25 hover:shadow-primary/40 transition-shadow"
          size="lg"
        >
          {mutation.isPending ? <Loader className="w-4 h-4 border-background" fullScreen={false} /> : <Save className="w-4 h-4" />}
          {mutation.isPending ? "Saving changes..." : "Save Content Changes"}
        </Button>
      </div>
    </form>
  );
}

// Main Component that fetches data and safely mounts the form
export default function ContentForm() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["homepageContent"],
    queryFn: getHomepageContent,
  });

  if (isLoading) return <Loader fullScreen={false} />;
  
  if (error) {
    return <div className="p-8 text-destructive text-center font-bold">Failed to load content. Please refresh.</div>;
  }

  // Passing data as a key guarantees fresh state instantiation without useEffect
  return <ContentFormInner key={data ? "loaded" : "empty"} initialData={data} />;
}
