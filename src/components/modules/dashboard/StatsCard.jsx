"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

const StatsCard = ({ title, value, change, trend = "up", icon: Icon, className }) => {
    const isPositive = trend === "up";

    return (
        <Card hoverEffect={true} padding="sm" className={cn("h-full", className)}>
            <CardContent className="space-y-4 p-4">
                <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">{title}</span>
                    <div className={cn("p-2 rounded-full bg-primary/10", "text-primary")}>
                        {Icon && <Icon className="h-4 w-4" />}
                    </div>
                </div>

                <div className="space-y-1">
                    <h3 className="text-2xl font-bold tracking-tight">{value}</h3>
                    {change && (
                        <div className="flex items-center text-xs">
                            <span className={cn(
                                "flex items-center font-medium mr-2",
                                isPositive ? "text-green-500" : "text-red-500"
                            )}>
                                {isPositive ? <ArrowUp className="h-3 w-3 mr-1" /> : <ArrowDown className="h-3 w-3 mr-1" />}
                                {change}
                            </span>
                            <span className="text-muted-foreground">vs last month</span>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

export default StatsCard;
