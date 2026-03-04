"use client";

import React, { useState } from "react";
import {
    User,
    Lock,
    Bell,
    Smartphone,
    Shield,
    Moon,
    Sun,
    Globe,
    Save,
    Trash2,
    AlertCircle,
    ChevronRight,
    Camera
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import InputGroup from "@/components/ui/InputGroup";
import { useUser } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/modules/auth/ProtectedRoute";
import Container from "@/components/ui/Container";

const SettingsPage = () => {
    const { data: user } = useUser();
    const [activeTab, setActiveTab] = useState("profile");

    const tabs = [
        { id: "profile", label: "Profile", icon: User },
        { id: "security", label: "Security", icon: Lock },
        { id: "notifications", label: "Notifications", icon: Bell },
        { id: "preferences", label: "Preferences", icon: Smartphone },
    ];

    const renderTabContent = () => {
        switch (activeTab) {
            case "profile":
                return <ProfileSettings user={user} />;
            case "security":
                return <SecuritySettings />;
            case "notifications":
                return <NotificationSettings />;
            case "preferences":
                return <PreferenceSettings />;
            default:
                return null;
        }
    };

    return (
        <ProtectedRoute>
            <Container className="pt-32 pb-12 max-w-4xl">
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-5 duration-700 pb-20">
                    {/* Header */}
                    <div>
                        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-foreground">Account Settings</h1>
                        <p className="text-muted-foreground mt-2 font-medium">Manage your personal information, security preferences, and account settings.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        {/* Sidebar Navigation */}
                        <div className="lg:col-span-3">
                            <div className="flex flex-col gap-1 sticky top-8">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-all duration-300 relative group",
                                            activeTab === tab.id
                                                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                                : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                        )}
                                    >
                                        <tab.icon className={cn("w-4 h-4", activeTab === tab.id ? "text-primary-foreground" : "text-primary")} />
                                        {tab.label}
                                        {activeTab === tab.id && (
                                            <motion.div
                                                layoutId="tab-indicator"
                                                className="absolute right-3"
                                                initial={{ opacity: 0, scale: 0.5 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                            >
                                                <ChevronRight className="w-4 h-4" />
                                            </motion.div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="lg:col-span-9">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {renderTabContent()}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </Container>
        </ProtectedRoute>
    );
};

/* --- Profile Settings Sub-component --- */
const ProfileSettings = ({ user }) => {
    return (
        <Card className="border-border/50 bg-card/50 backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl shadow-primary/5">
            <CardHeader className="border-b border-border/50 pb-6">
                <CardTitle className="text-xl font-black tracking-tight">Public Profile</CardTitle>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-1">Personal information visible to the community</p>
            </CardHeader>
            <CardContent className="pt-8 space-y-8">
                {/* Avatar Section */}
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="relative group cursor-pointer">
                        <div className="w-24 h-24 rounded-full bg-primary/10 border-4 border-background flex items-center justify-center overflow-hidden shadow-xl ring-2 ring-primary/20">
                            {user?.profilePicture ? (
                                <img src={user.profilePicture} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                <User className="w-10 h-10 text-primary" />
                            )}
                        </div>
                        <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Camera className="w-6 h-6 text-white" />
                        </div>
                    </div>
                    <div className="text-center md:text-left space-y-2">
                        <h4 className="text-lg font-bold">Profile Picture</h4>
                        <p className="text-sm text-muted-foreground">Upload a new photo. Recommended size: 400x400px.</p>
                        <div className="flex gap-2 justify-center md:justify-start">
                            <Button size="sm" variant="primary">Change Photo</Button>
                            <Button size="sm" variant="outline">Remove</Button>
                        </div>
                    </div>
                </div>

                {/* Info Form */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputGroup label="Full Name" placeholder="Alex Johnson" defaultValue={user?.name} />
                    <InputGroup label="Display Name" placeholder="alex_trains" defaultValue={user?.name?.split(' ')[0].toLowerCase()} />
                    <div className="md:col-span-2">
                        <InputGroup label="Bio" placeholder="Tell us about yourself..." />
                    </div>
                </div>

                <div className="pt-6 border-t border-border/50 flex justify-end">
                    <Button icon={<Save className="w-4 h-4" />}>Save Changes</Button>
                </div>
            </CardContent>
        </Card>
    );
};

/* --- Security Settings Sub-component --- */
const SecuritySettings = () => {
    return (
        <div className="space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-xl rounded-3xl shadow-xl shadow-primary/5">
                <CardHeader className="border-b border-border/50 pb-6">
                    <CardTitle className="text-xl font-black tracking-tight">Security & Password</CardTitle>
                </CardHeader>
                <CardContent className="pt-8 space-y-6">
                    <div className="space-y-4">
                        <InputGroup label="Current Password" type="password" placeholder="••••••••" />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputGroup label="New Password" type="password" placeholder="••••••••" />
                            <InputGroup label="Confirm New Password" type="password" placeholder="••••••••" />
                        </div>
                    </div>
                    <div className="pt-4 border-t border-border/50 flex justify-end">
                        <Button variant="primary">Update Password</Button>
                    </div>
                </CardContent>
            </Card>

            <Card className="border-red-500/20 bg-red-500/5 rounded-3xl overflow-hidden">
                <CardContent className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="space-y-1">
                        <h4 className="text-red-500 font-bold flex items-center gap-2 text-lg">
                            <AlertCircle className="w-5 h-5" />
                            Danger Zone
                        </h4>
                        <p className="text-sm text-muted-foreground">Permanently delete your account and all associated data.</p>
                    </div>
                    <Button variant="danger" icon={<Trash2 className="w-4 h-4" />}>Delete Account</Button>
                </CardContent>
            </Card>
        </div>
    );
};

/* --- Notification Settings Sub-component --- */
const NotificationSettings = () => {
    const [notifs, setNotifs] = useState({
        emailReminders: true,
        pushWorkouts: true,
        newsletter: false,
        achievement: true
    });

    const toggle = (key) => setNotifs(p => ({ ...p, [key]: !p[key] }));

    return (
        <Card className="border-border/50 bg-card/50 backdrop-blur-xl rounded-3xl shadow-xl">
            <CardHeader className="border-b border-border/50 pb-6">
                <CardTitle className="text-xl font-black tracking-tight">Notifications</CardTitle>
                <p className="text-xs text-muted-foreground font-bold tracking-widest uppercase mt-1">Control how we contact you</p>
            </CardHeader>
            <CardContent className="pt-6 space-y-2">
                {[
                    { id: "emailReminders", title: "Email Reminders", desc: "Get daily workout and goal reminders via email." },
                    { id: "pushWorkouts", title: "Push Notifications", desc: "Real-time alerts for your scheduled sessions." },
                    { id: "newsletter", title: "Newsletter", desc: "Weekly digest of fitness tips and platform updates." },
                    { id: "achievement", title: "Achievements", desc: "Celebrate when you hit new milestones." }
                ].map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-secondary/30 rounded-2xl hover:bg-secondary/50 transition-colors">
                        <div className="space-y-1">
                            <p className="text-sm font-bold">{item.title}</p>
                            <p className="text-xs text-muted-foreground font-medium">{item.desc}</p>
                        </div>
                        <button
                            onClick={() => toggle(item.id)}
                            className={cn(
                                "w-12 h-6 rounded-full transition-all duration-300 relative",
                                notifs[item.id] ? "bg-primary" : "bg-muted"
                            )}
                        >
                            <div className={cn(
                                "absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 shadow-sm",
                                notifs[item.id] ? "right-1" : "left-1"
                            )} />
                        </button>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
};

/* --- Preference Settings Sub-component --- */
const PreferenceSettings = () => {
    return (
        <Card className="border-border/50 bg-card/50 backdrop-blur-xl rounded-3xl shadow-xl">
            <CardHeader className="border-b border-border/50 pb-6">
                <CardTitle className="text-xl font-black tracking-tight">App Preferences</CardTitle>
            </CardHeader>
            <CardContent className="pt-8 space-y-8">
                {/* Theme Selection */}
                <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Interface Theme</h4>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {[
                            { id: "light", label: "Light", icon: Sun },
                            { id: "dark", label: "Dark", icon: Moon, active: true },
                            { id: "system", label: "System", icon: Shield },
                        ].map((theme) => (
                            <button
                                key={theme.id}
                                className={cn(
                                    "flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all duration-300",
                                    theme.active
                                        ? "border-primary bg-primary/5 text-primary"
                                        : "border-border/50 hover:border-border hover:bg-secondary/50 text-muted-foreground hover:text-foreground"
                                )}
                            >
                                <theme.icon className="w-6 h-6" />
                                <span className="text-xs font-bold uppercase">{theme.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Units and Localization */}
                <div className="pt-6 border-t border-border/50 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Measurement Units</h4>
                            <div className="flex gap-2">
                                <Button size="sm" variant="primary" className="flex-1">Metric (kg, cm)</Button>
                                <Button size="sm" variant="outline" className="flex-1">Imperial (lb, in)</Button>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Language</h4>
                            <Button variant="outline" className="w-full justify-between">
                                <div className="flex items-center gap-2">
                                    <Globe className="w-4 h-4" />
                                    English (US)
                                </div>
                                <ChevronRight className="w-4 h-4 opacity-50" />
                            </Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default SettingsPage;
