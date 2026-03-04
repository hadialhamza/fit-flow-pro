"use client";

import React, { useState, useEffect } from "react";
import { useUser, useUpdateProfile } from "@/hooks/useAuth";
import { customToast } from "@/components/ui/customToast";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import InputGroup from "@/components/ui/InputGroup";
import { User, Mail, FileText, Camera, Save, Loader2 } from "lucide-react";
import ProtectedRoute from "@/components/modules/auth/ProtectedRoute";
import Container from "@/components/ui/Container";

export default function ProfilePage() {
    const { data: user } = useUser();
    const { mutateAsync: updateProfile, isPending } = useUpdateProfile();

    const [formData, setFormData] = useState({
        name: "",
        bio: "",
        profilePicture: "",
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || "",
                bio: user.bio || "",
                profilePicture: user.profilePicture || "",
            });
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await updateProfile(formData);
            customToast.success("Profile Updated", "Your information has been saved successfully.");
        } catch (error) {
            customToast.error("Update Failed", error.message || "Failed to update profile.");
        }
    };

    return (
        <ProtectedRoute>
            <Container className="pt-32 pb-12 max-w-4xl">
                <div className="space-y-8">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">My Profile</h1>
                        <p className="text-muted-foreground mt-2">Manage your account information and preferences.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Profile Sidebar */}
                        <div className="space-y-6">
                            <Card className="overflow-hidden">
                                <CardContent className="pt-8 pb-6 text-center">
                                    <div className="relative inline-block group">
                                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/20 bg-muted mb-4 mx-auto">
                                            {formData.profilePicture ? (
                                                <img
                                                    src={formData.profilePicture}
                                                    alt={user?.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary text-4xl font-bold">
                                                    {user?.name?.charAt(0).toUpperCase()}
                                                </div>
                                            )}
                                        </div>
                                        <button className="absolute bottom-1 right-1 p-2 bg-primary text-primary-foreground rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Camera className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <h3 className="text-xl font-bold">{user?.name}</h3>
                                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                                    <div className="mt-4 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                                        {user?.role?.toUpperCase() || "USER"}
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader className="pb-2">
                                    <CardTitle className="text-sm font-medium">Quick Stats</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-muted-foreground">Calories Goal:</span>
                                        <span className="font-semibold text-primary">{user?.fitnessGoal?.adjustedDailyCalories || "N/A"} kcal</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-muted-foreground">Current Weight:</span>
                                        <span className="font-semibold">{user?.weight || "N/A"} kg</span>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-muted-foreground">BMI:</span>
                                        <span className="font-semibold text-blue-500">{user?.calculatedMetrics?.bmi || "N/A"}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Profile Form */}
                        <div className="md:col-span-2 space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle>Personal Information</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <InputGroup
                                            label="Full Name"
                                            name="name"
                                            placeholder="Your Full Name"
                                            icon={User}
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                        />

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-foreground">Biography</label>
                                            <div className="relative">
                                                <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                                                <textarea
                                                    name="bio"
                                                    value={formData.bio}
                                                    onChange={handleChange}
                                                    placeholder="Tell us about yourself..."
                                                    rows={4}
                                                    className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none text-sm placeholder:text-muted-foreground"
                                                />
                                            </div>
                                        </div>

                                        <InputGroup
                                            label="Email Address"
                                            type="email"
                                            icon={Mail}
                                            value={user?.email || ""}
                                            disabled
                                            helperText="Contact support to change your email address."
                                        />

                                        <InputGroup
                                            label="Profile Picture URL"
                                            name="profilePicture"
                                            placeholder="https://example.com/photo.jpg"
                                            icon={Camera}
                                            value={formData.profilePicture}
                                            onChange={handleChange}
                                            helperText="Paste a link to your profile picture (e.g., from Gravatar or a social profile)."
                                        />

                                        <div className="flex justify-end pt-4 border-t border-border mt-8">
                                            <Button
                                                type="submit"
                                                disabled={isPending}
                                                className="flex items-center gap-2"
                                            >
                                                {isPending ? (
                                                    <Loader2 className="w-4 h-4 animate-spin" />
                                                ) : (
                                                    <Save className="w-4 h-4" />
                                                )}
                                                Save Changes
                                            </Button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>

                            {/* Physical Metrics Snapshot */}
                            <Card>
                                <CardHeader>
                                    <CardTitle>Health Profile</CardTitle>
                                </CardHeader>
                                <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    <div className="p-4 bg-muted/30 rounded-2xl border border-border/50 text-center">
                                        <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Age</p>
                                        <p className="text-xl font-bold">{user?.age || "-"}</p>
                                    </div>
                                    <div className="p-4 bg-muted/30 rounded-2xl border border-border/50 text-center">
                                        <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Height</p>
                                        <p className="text-xl font-bold">{user?.height || "-"} cm</p>
                                    </div>
                                    <div className="p-4 bg-muted/30 rounded-2xl border border-border/50 text-center">
                                        <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Weight</p>
                                        <p className="text-xl font-bold">{user?.weight || "-"} kg</p>
                                    </div>
                                    <div className="p-4 bg-muted/30 rounded-2xl border border-border/50 text-center">
                                        <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1">Gender</p>
                                        <p className="text-xl font-bold capitalize">{user?.gender || "-"}</p>
                                    </div>
                                </CardContent>
                                <div className="px-6 pb-6 text-center">
                                    <p className="text-xs text-muted-foreground">
                                        Physical metrics can be updated via the <span className="text-primary font-medium">Dashboard Goals</span> section.
                                    </p>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </Container>
        </ProtectedRoute>
    );
}
