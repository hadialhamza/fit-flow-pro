"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Dumbbell, Calendar, Clock, Flame } from "lucide-react";

const activities = [
    {
        id: 1,
        title: "Full Body HIIT",
        date: "Today, 9:00 AM",
        duration: "45 min",
        calories: "320 kcal",
        icon: Flame, // Changed to Flame for HIIT
    },
    {
        id: 2,
        title: "Morning Yoga",
        date: "Yesterday, 7:00 AM",
        duration: "30 min",
        calories: "150 kcal",
        icon: Calendar,
    },
    {
        id: 3,
        title: "Strength Training",
        date: "Mon, 5:30 PM",
        duration: "60 min",
        calories: "450 kcal",
        icon: Dumbbell,
    },
    {
        id: 4,
        title: "Cardio Blast",
        date: "Sun, 10:00 AM",
        duration: "40 min",
        calories: "280 kcal",
        icon: Flame,
    },
];

const RecentActivity = () => {
    return (
        <Card className="h-full">
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {activities.map((activity) => (
                        <div
                            key={activity.id}
                            className="flex items-center justify-between p-3 rounded-xl bg-background border border-border hover:bg-accent/50 transition-colors"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-2.5 bg-primary/10 rounded-full text-primary">
                                    <activity.icon className="h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm">{activity.title}</h4>
                                    <p className="text-xs text-muted-foreground">{activity.date}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="flex items-center justify-end gap-1 text-sm font-medium text-foreground">
                                    <Flame className="h-3 w-3 text-orange-500" />
                                    {activity.calories}
                                </div>
                                <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground mt-0.5">
                                    <Clock className="h-3 w-3" />
                                    {activity.duration}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default RecentActivity;
