import React from "react";
import { CheckCircle2 } from "lucide-react";
import SectionTitle from "@/components/ui/SectionTitle";
import { Card, CardContent } from "@/components/ui/Card";

export default function AuthHero({ title, subtitle, benefits }) {
  return (
    <Card hoverEffect={false} className="w-full">
      <CardContent className="py-7">
        <SectionTitle
          align="center"
          title={title}
          subtitle={subtitle}
          className="mb-8"
          titleClassName="text-3xl xl:text-4xl leading-tight"
        />

        <div className="space-y-4 w-full flex flex-col items-center">
          {benefits.map((benefit, i) => (
            <div
              key={i}
              className="flex items-center justify-center gap-3 w-full text-center"
            >
              <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm font-medium text-foreground leading-relaxed">
                {benefit}
              </span>
            </div>
          ))}
        </div>

        <div className="hidden lg:block mt-10 bg-background/60 border border-border p-5 rounded-2xl w-full text-center">
          <p className="italic text-muted-foreground mb-4 text-sm">
            &quot;FitFlow Pro completely transformed how I track my workouts.
            The insights are incredible.&quot;
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs">
              JS
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">John Smith</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
