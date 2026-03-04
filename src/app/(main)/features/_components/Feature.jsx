import { BadgeCheck, Check } from "lucide-react";
import React from 'react'

export default function Feature({
    title,
    description,
    icon: Icon,
    color,
    itemColor,
    imagePosition,
    stats,
    features,
}) {
    const content = (
        <div className="space-y-6">
            <div className={`w-14 h-14 rounded-xl bg-linear-to-br ${color} flex items-center justify-center shadow-xl`}>
                <Icon className="w-7 h-7 text-white" />
            </div>

            <div>
                <h3 className="text-3xl font-bold mb-3">{title}</h3>
                <p className="text-muted-foreground text-lg">{description}</p>
            </div>

            <div className="flex gap-4 flex-wrap">
                {stats.map((stat, i) => (
                    <div
                        key={i}
                        className="bg-muted border border-border rounded-[var(--radius)] p-4 flex-1 text-center"
                    >
                        <div className="text-2xl font-bold mb-1.5">
                            {stat.value}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>

            <div className="space-y-1.5">
                {features.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <BadgeCheck className={`w-5 h-5 ${itemColor}`} />
                        <span className="text-muted-foreground">
                            {item}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );

    const visual = (
        <div className="bg-muted border border-border rounded-xl p-8 shadow-xl  relative overflow-hidden">

            <div className={`absolute inset-0 bg-linear-to-br ${color} opacity-5`}></div>

            <div className="relative space-y-6">
                <div className="h-48 bg-muted-foreground/8 shadow-md rounded-xl flex items-center justify-center border-2 border-border">
                    <Icon className="w-16 h-16 text-muted-foreground" />
                </div>

                <div className="grid grid-cols-3 gap-3">
                    {[65, 80, 45].map((value, i) => (
                        <div
                            key={i}
                            className="bg-background/40 rounded-lg p-3 shadow-lg border-2 border-border"
                        >
                            <div className="h-2 bg-muted-foreground/20 rounded-full mb-2 overflow-hidden">
                                <div
                                    className={`h-full bg-linear-to-r ${color}`}
                                    style={{ width: `${value}%` }}
                                />
                            </div>
                            <div className="text-sm text-muted-foreground">
                                {value}%
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div
            className={`grid lg:grid-cols-2 gap-12 items-center ${imagePosition === "left" ? "lg:grid-flow-dense" : ""
                }`}
        >
            {imagePosition === "right" ? (
                <>
                    <div>{content}</div>
                    <div>{visual}</div>
                </>
            ) : (
                <>
                    <div className="lg:col-start-2">{content}</div>
                    <div className="lg:col-start-1 lg:row-start-1">{visual}</div>
                </>
            )}
        </div>
    );
}