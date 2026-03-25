import React from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import DecorativeElements from "@/components/ui/DecorativeElements";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";

const NewsletterCTA = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <DecorativeElements
        text="INSIGHTS"
        textClassName="lg:-right-32 -rotate-90 opacity-10"
        align={{ text: "right" }}
      />

      <Container>
        <ScrollAnimation direction="scale">
          <div className="relative rounded-[4rem] p-12 md:p-20 text-center overflow-hidden bg-slate-950 text-white shadow-2xl">
            {/* Background Decorative Gradient Blobs */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(16,185,129,0.1)_0%,transparent_50%)]"></div>
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(16,185,129,0.1)_0%,transparent_50%)]"></div>
            
            <div className="relative z-10 max-w-2xl mx-auto space-y-8 flex flex-col items-center">
              <SectionTitle
                tag="Knowledge Stream"
                title="Synchronize Your Inbox"
                subtitle="Join 50,000+ performance athletes receiving weekly data-driven health insights directly from our lab."
                align="center"
                titleClassName="text-white"
                subtitleClassName="text-slate-400"
              />
              
              <div className="w-full max-w-md mt-6">
                <div className="relative flex items-center p-2 rounded-full bg-white/5 border border-white/10 focus-within:border-primary transition-all duration-300">
                  <input
                    type="email"
                    placeholder="Enter Protocol Email..."
                    className="flex-1 bg-transparent px-6 py-3 text-sm outline-none placeholder:text-slate-500"
                  />
                  <Button className="rounded-full px-6 py-6 group">
                    <span className="hidden sm:inline">Connect</span>
                    <Send size={18} className="ml-0 sm:ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                </div>
                <p className="mt-4 text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                    No-Spam Encryption Active
                </p>
              </div>
            </div>

            {/* Subtle Grid Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          </div>
        </ScrollAnimation>
      </Container>
    </section>
  );
};

export default NewsletterCTA;
