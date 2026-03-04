'use client';

import SectionTitle from "@/components/ui/SectionTitle";
import { Calculator, Flame, Scale } from "lucide-react";
import React, { useState } from "react";
import BMICalculation from "./BMICalculation";
import BMRCalculation from "./BMRCalculation";

export default function BodyMetrics() {

  const [feet, setFeet] = useState("");
  const [inch, setInch] = useState("");
  const [weight, setWeight] = useState("");

  return (
    <section className="bg-background text-foreground">
      <SectionTitle
        tag="Body Metrics"
        tagIcon={
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        }
        title="Understand Your Baseline"
        subtitle="Precision starts with knowing your body's fundamental metrics and energy requirements."
        align="center"
        className="mb-8"
      />

      <div className="grid lg:grid-cols-2 gap-8">
        {/* BMI Card */}
        <div className="bg-secondary border border-border rounded-[var(--radius)] p-8 transition-all hover:shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
              <Scale className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold">Body Mass Index</h3>
              <p className="text-sm text-muted-foreground">
                Weight-to-height ratio
              </p>
            </div>
          </div>

          <p className="text-muted-foreground mb-6 leading-relaxed">
            BMI provides a quick assessment of body composition relative to
            height. Track changes over time to measure progress alongside
            strength and performance metrics.
          </p>

          {/* BMI Scale */}
          <div className="space-y-4 mb-6">
            <div className="text-sm font-semibold text-foreground">
              BMI Range Categories
            </div>

            <div className="relative h-10 rounded-xl overflow-hidden flex shadow-lg">
              <div className="w-1/4 bg-blue-500/80 flex items-center justify-center text-xs text-white font-semibold">
                &lt;18.5
              </div>
              <div className="w-1/4 bg-green-500/80 flex items-center justify-center text-xs text-white font-semibold">
                18.5-24.9
              </div>
              <div className="w-1/4 bg-yellow-500/80 flex items-center justify-center text-xs text-white font-semibold">
                25-29.9
              </div>
              <div className="w-1/4 bg-red-500/90 flex items-center justify-center text-xs text-white font-semibold">
                30+
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 text-xs text-muted-foreground font-medium">
              <div className="text-center">Underweight</div>
              <div className="text-center">Normal</div>
              <div className="text-center">Overweight</div>
              <div className="text-center">Obese</div>
            </div>
          </div>

          {/* Calculator */}
          <div className="bg-background border border-border rounded-[var(--radius)] p-6 mt-7">
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="w-4 h-4 text-primary" />
              <div className="text-sm font-semibold text-foreground">
                Quick BMI Check
              </div>
            </div>

            <BMICalculation
              feet={feet}
              inch={inch}
              weight={weight}
              setFeet={setFeet}
              setInch={setInch}
              setWeight={setWeight}
            />
          </div>
        </div>

        {/* BMR Card */}
        <div className="bg-secondary border border-border rounded-[var(--radius)] p-8 transition-all hover:shadow-xl">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center">
              <Flame className="w-7 h-7 text-accent" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold">
                Basal Metabolic Rate
              </h3>
              <p className="text-sm text-muted-foreground">
                Daily energy expenditure
              </p>
            </div>
          </div>

          <p className="text-muted-foreground mb-6 leading-relaxed">
            BMR calculates the calories your body burns at rest. Understanding
            this baseline helps you set precise nutrition targets for cutting,
            bulking, or maintenance.
          </p>

          {/* Energy Breakdown */}
          <div className="space-y-4 mb-3">
            <div className="text-sm font-semibold text-foreground">
              Energy Burn Factors
            </div>

            <div className="space-y-1.5">
              {[
                { label: "Resting metabolism", value: "60-75%" },
                { label: "Physical activity", value: "15-30%" },
                { label: "Food digestion", value: "10%" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between"
                >
                  <p className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                    <span className="text-muted-foreground text-sm">
                      {item.label}
                    </span>
                  </p>
                  <p className="font-semibold">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-background border border-border rounded-[var(--radius)] p-6">
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="w-4 h-4 text-primary" />
              <div className="text-sm font-semibold text-foreground">
                Quick BMR Check
              </div>
            </div>

            <BMRCalculation
              feet={feet}
              inch={inch}
              weight={weight}
            />
          </div>
        </div>
      </div>
    </section>
  );
}