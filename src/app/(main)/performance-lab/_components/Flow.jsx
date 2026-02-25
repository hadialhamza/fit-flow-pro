import SectionTitle from "@/components/ui/SectionTitle";
import {
  ArrowRight,
  Brain,
  Database,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import React from "react";

export default function Flow() {

  const steps = [
    {
      icon: <Database className="w-9 h-9" />,
      title: "Activity Input",
      desc: "Workouts, reps, sets, weight, cardio, and recovery data logged automatically.",
      iconBg: "bg-linear-to-br from-cyan-500/10 to-cyan-600/30",
      iconColor: "text-cyan-500",
      lineColor: "bg-cyan-500/40"
    },
    {
      icon: <Brain className="w-9 h-9" />,
      title: "Data Processing",
      desc: "AI analyzes patterns, compares baselines, and identifies trends across your history.",
      iconBg: "bg-linear-to-br from-purple-500/10 to-purple-600/30",
      iconColor: "text-purple-500",
      lineColor: "bg-purple-500/40"
    },
    {
      icon: <Lightbulb className="w-9 h-9" />,
      title: "Smart Insight",
      desc: "Personalized recommendations generated based on your unique performance profile.",
      iconBg: "bg-gradient-to-br from-yellow-500/10 to-yellow-600/30",
      iconColor: "text-yellow-500",
      lineColor: "bg-yellow-500/60"
    },
    {
      icon: <TrendingUp className="w-9 h-9" />,
      title: "Improved Output",
      desc: "Execute optimized workouts with confidence, backed by data-driven intelligence.",
      iconBg: "bg-gradient-to-br from-emerald-500/10 to-emerald-600/30",
      iconColor: "text-green-500"
    },
  ];

  return (
    <section className="bg-background text-foreground">
      <SectionTitle
        tag="Insight Flow"
        tagIcon={
          <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
        }
        title="Intelligence Pipeline"
        subtitle="From raw activity data to personalized performance recommendations in milliseconds."
        align="center"
        className="mb-8"
      />

      <div className="relative">
        <div className="grid lg:grid-cols-4 gap-8 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative group">

              {/* Desktop Connector */}
              {index !== steps.length - 1 && (
                <div
                  className={`hidden lg:block absolute top-1/2 left-full w-8 h-0.5 -translate-y-1/2 ${step.lineColor}`}
                />
              )}

              <div className="bg-secondary border border-border rounded-[var(--radius)] p-6 transition-all hover:shadow-xl hover:-translate-y-1">
                <div className="flex flex-col items-center text-center">
                  <div
                    className={`w-20 h-20 rounded-[var(--radius)] ${step.iconBg} ${step.iconColor} flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110`}
                  >
                    {step.icon}
                  </div>

                  <h3 className="text-lg font-semibold mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Mobile Arrow */}
                {index !== steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-4">
                    <ArrowRight
                      className={`w-5 h-5 rotate-90 ${step.iconColor}`}
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid md:grid-cols-2 gap-8">

        {/* Insight Card 1 */}
        <div className="bg-secondary border border-border rounded-[var(--radius)] p-6 hover:shadow-lg hover:-translate-y-1 transition">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-[var(--radius)] bg-yellow-500/15 text-yellow-600 flex items-center justify-center p-3">
              <Lightbulb className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-2">
                Recovery Optimization
              </h4>

              <p className="text-sm text-muted-foreground leading-relaxed">
                Your recovery time has decreased by 18%. Consider increasing training intensity by 10–15% next week.
              </p>
            </div>
          </div>
        </div>

        {/* Insight Card 2 */}
        <div className="bg-secondary border border-border rounded-[var(--radius)] p-6 hover:shadow-lg hover:-translate-y-1 hover:shadow-md transition">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-[var(--radius)] bg-green-500/15 text-green-600 flex items-center justify-center p-3">
              <TrendingUp className="w-8 h-8" />
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-2">
                Performance Peak Detected
              </h4>

              <p className="text-sm text-muted-foreground leading-relaxed">
                You perform 24% better on Tuesday and Thursday mornings.
                Schedule heavy lifts during these windows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}