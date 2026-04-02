import React from "react";
import PageHeader from "../_components/PageHeader";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import {
  FileText,
  LineChart,
  PieChart,
  TrendingUp,
  Calendar,
  Mail,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

export const metadata = {
  title: "Weekly Reports | FitFlow Pro",
  description:
    "Get detailed insights into your weekly progress and performance trends.",
};

const ReportFeature = ({ icon: Icon, title, description }) => (
  <div className="flex gap-4 p-6 rounded-2xl bg-card/40 border border-border/50 hover:border-primary/30 transition-all">
    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
      <Icon className="w-6 h-6 text-primary" />
    </div>
    <div>
      <h3 className="font-bold text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  </div>
);

export default function ReportsPage() {
  return (
    <main className="min-h-screen bg-background pb-24">
      <PageHeader
        title="Weekly Progress Reports"
        imageSrc="/assets/page/reports-page.svg"
        imageAlt="Weekly Performance Reports"
      />

      <Container className="mt-16 md:mt-24 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionTitle
              tag="Analytics"
              title="Data-Driven Insights Sent to You"
              subtitle="Every week, FitFlow Pro aggregates your workout intensity, nutritional balance, and habit consistency into a beautiful PDF report."
              align="left"
              className="mb-8"
            />

            <div className="space-y-4 mb-10">
              <ReportFeature
                icon={TrendingUp}
                title="Performance Trends"
                description="See how your strength and endurance have evolved week-over-week."
              />
              <ReportFeature
                icon={PieChart}
                title="Macro Breakdown"
                description="Understand your nutritional balance and caloric adherence."
              />
              <ReportFeature
                icon={Calendar}
                title="Consistency Score"
                description="A visual representation of your training frequency and habit streaks."
              />
              <ReportFeature
                icon={Mail}
                title="Email Delivery"
                description="Get your report delivered straight to your inbox every Sunday night."
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/dashboard/performance">
                <Button
                  size="lg"
                  className="h-14 px-8 text-base font-bold shadow-lg shadow-primary/20"
                >
                  View Real-time Analytics{" "}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="/dashboard/settings">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-14 px-8 text-base font-bold"
                >
                  Email Preferences
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative">
            {/* Mock Report UI */}
            <div className="bg-card/80 border border-border/80 rounded-3xl p-8 shadow-2xl relative z-10 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-black tracking-widest text-primary">
                      Report #12
                    </p>
                    <h4 className="font-bold text-sm">March 24 - 30, 2026</h4>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">
                    Performance Score
                  </p>
                  <p className="text-xl font-black text-secondary">92/100</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold mb-3 uppercase tracking-wider text-muted-foreground">
                    Weekly Overview
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-secondary/5 border border-secondary/10">
                      <p className="text-[10px] font-bold text-muted-foreground">
                        Total Lift Volume
                      </p>
                      <p className="text-lg font-black">
                        24,500 <span className="text-xs font-normal">kg</span>
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                      <p className="text-[10px] font-bold text-muted-foreground">
                        Avg. Calories
                      </p>
                      <p className="text-lg font-black">
                        2,450 <span className="text-xs font-normal">kcal</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="h-40 w-full bg-muted/30 rounded-2xl flex items-center justify-center border border-dashed border-border/50">
                  <LineChart className="w-12 h-12 text-muted-foreground/20" />
                  <p className="text-xs text-muted-foreground/40 absolute bottom-4 italic">
                    Detailed visualization available on Dashboard
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative background elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -z-10" />
          </div>
        </div>
      </Container>
    </main>
  );
}
