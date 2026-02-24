"use client";

import React, { useMemo } from "react";

export default function BMICalculation({ feet, inch, weight, setFeet, setInch, setWeight }) {

    const { bmi, category } = useMemo(() => {
        const f = parseFloat(feet);
        const i = parseFloat(inch);
        const w = parseFloat(weight);

        if (!f || !w || f <= 0 || w <= 0) return { bmi: null, category: null };

        const totalInches = f * 12 + (i || 0);
        const heightInMeter = totalInches * 0.0254;

        if (!heightInMeter) return { bmi: null, category: null };

        const calculatedBmi = w / (heightInMeter * heightInMeter);
        const rounded = calculatedBmi.toFixed(1);

        let bmiCategory = "";

        if (calculatedBmi < 18.5) bmiCategory = "Underweight";
        else if (calculatedBmi < 25) bmiCategory = "Normal";
        else if (calculatedBmi < 30) bmiCategory = "Overweight";
        else bmiCategory = "Obese";

        return { bmi: rounded, category: bmiCategory };
    }, [feet, inch, weight]);

    const categoryStyles = {
        Underweight: {
            bg: "bg-blue-500/10",
            border: "border-blue-500/40",
            text: "text-blue-600",
        },
        Normal: {
            bg: "bg-green-500/10",
            border: "border-green-500/40",
            text: "text-green-600",
        },
        Overweight: {
            bg: "bg-yellow-500/10",
            border: "border-yellow-500/40",
            text: "text-yellow-600",
        },
        Obese: {
            bg: "bg-red-500/10",
            border: "border-red-500/40",
            text: "text-red-600",
        },
    };

    return (
        <div>
            <div className="grid grid-cols-3 gap-3 mb-4">
                {/* Height - Feet */}
                <div>
                    <label className="text-xs text-muted-foreground mb-1 block">
                        Height
                    </label>
                    <div className="relative">
                        <input
                            type="number"
                            value={feet}
                            onChange={(e) => setFeet(e.target.value)}
                            className="w-full h-10 bg-secondary border border-border rounded-lg px-3 pr-10 outline-none"
                            placeholder="5"
                            min="0"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-foreground">
                            ft
                        </span>
                    </div>
                </div>

                {/* Height - Inch */}
                <div>
                    <label className="text-xs text-muted-foreground mb-1 block opacity-0">
                        Inch
                    </label>
                    <div className="relative">
                        <input
                            type="number"
                            value={inch}
                            onChange={(e) => setInch(e.target.value)}
                            className="w-full h-10 bg-secondary border border-border rounded-lg px-3 pr-10 outline-none"
                            placeholder="8"
                            min="0"
                            max="11"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-foreground">
                            in
                        </span>
                    </div>
                </div>

                {/* Weight */}
                <div>
                    <label className="text-xs text-muted-foreground mb-1 block">
                        Weight
                    </label>
                    <div className="relative">
                        <input
                            type="number"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                            className="w-full h-10 bg-secondary border border-border rounded-lg px-3 pr-12 outline-none"
                            placeholder="80"
                            min="0"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-foreground">
                            kg
                        </span>
                    </div>
                </div>
            </div>

            {/* Result */}
            <div className="flex items-center justify-between">
                <div>
                    <div className="text-sm text-muted-foreground mb-1">Your BMI</div>
                    <div className="text-3xl font-bold">
                        {bmi ? bmi : "--"}
                    </div>
                </div>

                {category && (
                    <div
                        className={`px-4 py-2 rounded-lg border ${categoryStyles[category].bg
                            } ${categoryStyles[category].border}`}
                    >
                        <div
                            className={`font-semibold text-sm ${categoryStyles[category].text
                                }`}
                        >
                            {category}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}