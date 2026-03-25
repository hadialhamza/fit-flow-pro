import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import DecorativeElements from "@/components/ui/DecorativeElements";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const PricingSection = () => {
  return (
    <section
      className="py-20 relative overflow-hidden bg-background"
      id="pricing"
    >
      {/* Background Decorative Text */}
      <DecorativeElements
        text="PRICING"
        align={{ text: "left" }}
        textClassName="-left-20"
      />

      <Container className="relative z-10">
        <SectionTitle
          tag="PRICING"
          title="Choose Your Flow"
          subtitle="Flexible plans for every stage of your fitness journey."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Starter Plan */}
          <ScrollAnimation direction="up" delay={0.1}>
            <div className="bg-primary/5 backdrop-blur-md border border-primary/40 p-8 rounded-3xl flex flex-col h-full hover:border-primary/30 transition-colors shadow-sm relative group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
              <div className="mb-8 items-center">
                <h4 className="text-xl font-bold mb-2">Starter</h4>
                <p className="text-muted-foreground text-sm">
                  Kickstart your fitness tracking.
                </p>
              </div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black">$0</span>
                <span className="text-muted-foreground font-bold">/mo</span>
              </div>
              <ul className="space-y-4 text-sm font-medium mb-10 flex-1">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  Basic Activity Tracking
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />5
                  Badges Unlockable
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <XCircle className="w-5 h-5 opacity-40 shrink-0" />
                  Weekly Email Reports
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <XCircle className="w-5 h-5 opacity-40 shrink-0" />
                  Advanced AI Analytics
                </li>
              </ul>
              <Button variant="outline">Start Free</Button>
            </div>
          </ScrollAnimation>

          {/* Standard Plan */}
          <ScrollAnimation direction="up" delay={0.2}>
            <div className="bg-primary/10 backdrop-blur-md border-2 border-primary/50 relative p-8 rounded-3xl flex flex-col h-full shadow-lg shadow-primary/5 transform">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider whitespace-nowrap shadow-md">
                Most Popular
              </div>
              <div className="mb-8 mt-2">
                <h4 className="text-xl font-bold mb-2">Standard</h4>
                <p className="text-muted-foreground text-sm">
                  Essential tools for health tracking.
                </p>
              </div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black text-primary">$9</span>
                <span className="text-muted-foreground font-bold">/mo</span>
              </div>
              <ul className="space-y-4 text-sm font-medium mb-10 flex-1">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  Advanced Activity Tracking
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  Weekly Email Reports
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  20 Badges Unlockable
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <XCircle className="w-5 h-5 opacity-40 shrink-0" />
                  Real-time AI Coaching
                </li>
              </ul>
              <Button>Get Standard</Button>
            </div>
          </ScrollAnimation>

          {/* Pro Plan */}
          <ScrollAnimation direction="up" delay={0.3}>
            <div className="bg-primary/5 backdrop-blur-md border border-primary/40 p-8 rounded-3xl flex flex-col h-full hover:border-primary/30 transition-colors shadow-sm relative group">
              <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
              <div className="mb-8">
                <h4 className="text-xl font-bold mb-2">Pro Elite</h4>
                <p className="text-muted-foreground text-sm">
                  The complete high-performance suite.
                </p>
              </div>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-black">$19</span>
                <span className="text-muted-foreground font-bold">/mo</span>
              </div>
              <ul className="space-y-4 text-sm font-medium mb-10 flex-1">
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  Full Biometric Integration
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  Real-time AI Coaching
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  Infinite Badge Progression
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                  Priority Support
                </li>
              </ul>
              <Button variant="outline">Go Pro Now</Button>
            </div>
          </ScrollAnimation>
        </div>
      </Container>
    </section>
  );
};

export default PricingSection;
