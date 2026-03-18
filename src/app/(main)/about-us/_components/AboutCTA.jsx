import React from "react";
import { Button } from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { ArrowRight } from "lucide-react";

const AboutCTA = () => {
  return (
    <section className="py-32 px-6">
      <Container>
        <ScrollAnimation direction="scale">
          <div className="relative rounded-[4rem] p-12 md:p-24 text-center overflow-hidden bg-slate-950 text-white shadow-2xl">
            {/* Background Decorative Gradient Blobs */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(16,185,129,0.15)_0%,transparent_50%)]"></div>
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(16,185,129,0.15)_0%,transparent_50%)]"></div>

            <div className="relative z-10 space-y-8 flex flex-col items-center">
              <SectionTitle
                tag="Initiate Your Phase"
                title="Join the Revolution."
                subtitle="Join the CodeCrafters vision of a smarter, healthier community. Initiate your transformation today with FitFlow Pro."
                align="center"
                titleClassName="text-white md:text-7xl underline decoration-primary italic decoration-offset-8"
                subtitleClassName="text-slate-400"
              />

              <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                <Button
                  size="lg"
                  className="px-10 py-8 text-xl rounded-full group"
                >
                  Initiate Protocol
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="px-10 py-8 text-xl rounded-full border-white/20 hover:bg-white/10 text-white transition-all"
                >
                  Explore Performance
                </Button>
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

export default AboutCTA;
