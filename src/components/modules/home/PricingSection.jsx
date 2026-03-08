import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import DecorativeElements from "@/components/ui/DecorativeElements";

const PricingSection = () => {
  return (
    <section className="py-24 relative overflow-hidden" id="pricing">
      {/* Background Decorative Text */}
      <DecorativeElements text="MEMBERSHIP" align={{ text: "left" }} />

      <Container className="relative z-10">
        <SectionTitle
          title={
            <>
              Choose Your <span className="text-primary">Flow</span>
            </>
          }
          subtitle="Flexible plans for every stage of your fitness journey."
          align="center"
          className="mb-16"
          titleClassName="text-4xl font-black tracking-tight mb-4"
          subtitleClassName="text-slate-400"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Standard Plan */}
          <ScrollAnimation direction="up" delay={0.1}>
            <div className="glass p-10 rounded-3xl flex flex-col justify-between border-slate-800 h-full">
              <div>
                <h4 className="text-xl font-bold mb-2">Standard</h4>
                <p className="text-slate-400 text-sm mb-8">
                  Essential tools for health tracking.
                </p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black">$0</span>
                  <span className="text-slate-500 font-bold">/mo</span>
                </div>
                <ul className="space-y-4 text-sm font-medium mb-12">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-lg">
                      check_circle
                    </span>{" "}
                    Basic Activity Tracking
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-lg">
                      check_circle
                    </span>{" "}
                    Weekly Email Reports
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-lg">
                      check_circle
                    </span>{" "}
                    5 Badges Unlockable
                  </li>
                  <li className="flex items-center gap-3 text-slate-500">
                    <span className="material-symbols-outlined text-lg">
                      cancel
                    </span>{" "}
                    Advanced AI Analytics
                  </li>
                </ul>
              </div>
              <button className="w-full py-4 border-2 border-primary/20 text-primary font-bold rounded-xl hover:bg-primary/10 transition-colors">
                Start Free
              </button>
            </div>
          </ScrollAnimation>

          {/* Pro Plan */}
          <ScrollAnimation direction="up" delay={0.2}>
            <div className="glass-pro p-10 rounded-3xl flex flex-col justify-between relative overflow-hidden ring-2 ring-primary h-full">
              <div className="absolute top-6 right-6 bg-primary text-background-dark text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter">
                Recommended
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Pro Elite</h4>
                <p className="text-slate-200 text-sm mb-8">
                  The complete high-performance suite.
                </p>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-black text-primary">$19</span>
                  <span className="text-slate-400 font-bold">/mo</span>
                </div>
                <ul className="space-y-4 text-sm font-medium mb-12">
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-lg">
                      check_circle
                    </span>{" "}
                    Full Biometric Integration
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-lg">
                      check_circle
                    </span>{" "}
                    Real-time AI Coaching
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-lg">
                      check_circle
                    </span>{" "}
                    Infinite Badge Progression
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-lg">
                      check_circle
                    </span>{" "}
                    Priority Support
                  </li>
                </ul>
              </div>
              <button className="w-full py-4 bg-primary text-background-dark font-bold rounded-xl hover:shadow-[0_0_30px_rgba(37,226,244,0.4)] transition-shadow">
                Go Pro Now
              </button>
            </div>
          </ScrollAnimation>
        </div>
      </Container>
    </section>
  );
};

export default PricingSection;
