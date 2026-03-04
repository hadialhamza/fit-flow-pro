"use client";

import React, { useMemo, useState } from "react";

export default function BMRCalculation({ feet, inch, weight }) {

    const [age, setAge] = useState("");
    const [gender, setGender] = useState("male");
    const [activity, setActivity] = useState(1.55);

    const { bmr, tdee } = useMemo(() => {
        const a = parseFloat(age);
        const f = parseFloat(feet);
        const i = parseFloat(inch);
        const w = parseFloat(weight);

        if (!a || !f || !w) return { bmr: null, tdee: null };

        const totalInches = f * 12 + (i || 0);
        const heightCm = totalInches * 2.54;

        let calculatedBMR;

        if (gender === "male") {
            calculatedBMR = 10 * w + 6.25 * heightCm - 5 * a + 5;
        } else {
            calculatedBMR = 10 * w + 6.25 * heightCm - 5 * a - 161;
        }

        const calculatedTDEE = calculatedBMR * activity;

        return {
            bmr: Math.round(calculatedBMR),
            tdee: Math.round(calculatedTDEE),
        };
    }, [age, gender, activity, feet, inch, weight]);

    const cut = tdee ? tdee - 500 : null;
    const bulk = tdee ? tdee + 500 : null;

    return (
        <div>
            <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                    <label className="text-xs text-muted-foreground mb-1 block">
                        Age
                    </label>
                    <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="25"
                        className="w-full h-10 px-3 rounded-lg border border-border bg-secondary"
                    />
                </div>

                <div>
                    <label className="text-xs text-muted-foreground mb-1 block">
                        Gender
                    </label>
                    <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-border bg-secondary"
                    >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>
            </div>

            <div className="mb-5">
                <label className="text-xs text-muted-foreground mb-1 block">
                    Activity Level
                </label>
                <select
                    value={activity}
                    onChange={(e) => setActivity(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg border border-border bg-secondary"
                >
                    <option value={1.2}>Sedentary (little/no exercise)</option>
                    <option value={1.375}>Light (1-3x/week)</option>
                    <option value={1.55}>Moderate (3-5x/week)</option>
                    <option value={1.725}>Active (6-7x/week)</option>
                    <option value={1.9}>Very Active (daily, intense)</option>
                </select>
            </div>

            {/* Results */}
            <div className="border-t border-border pt-4">
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                        <div className="text-xs text-muted-foreground">
                            Base BMR
                        </div>
                        <div className="text-2xl font-bold">
                            {bmr || "--"}
                        </div>
                        <div className="text-xs text-muted-foreground">
                            cal/day
                        </div>
                    </div>

                    <div>
                        <div className="text-xs text-muted-foreground">
                            Active TDEE
                        </div>
                        <div className="text-2xl font-bold text-primary">
                            {tdee || "--"}
                        </div>
                        <div className="text-xs text-muted-foreground">
                            cal/day
                        </div>
                    </div>
                </div>

                {tdee && (
                    <div className="flex gap-2">
                        <div className="flex-1 text-center py-2 bg-red-500/10 border border-red-500/30 rounded-lg">
                            <div className="text-xs">Cut</div>
                            <div className="font-semibold text-red-600">
                                {cut}
                            </div>
                        </div>

                        <div className="flex-1 text-center py-2 bg-primary/10 border border-primary/30 rounded-lg">
                            <div className="text-xs">Maintain</div>
                            <div className="font-semibold text-primary">
                                {tdee}
                            </div>
                        </div>

                        <div className="flex-1 text-center py-2 bg-green-500/10 border border-green-500/30 rounded-lg">
                            <div className="text-xs">Bulk</div>
                            <div className="font-semibold text-green-600">
                                {bulk}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}