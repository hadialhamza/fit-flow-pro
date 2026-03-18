import Image from "next/image";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import { Dumbbell, Activity } from "lucide-react";
import DecorativeElements from "@/components/ui/DecorativeElements";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
const AboutSection = ({ data }) => {
  const aboutUsImagePath = "/assets/svg/about-us.svg";
  return (
    <section className="py-20 relative">
      <DecorativeElements
        text={data?.tag || "ABOUT"}
        textClassName="lg:-right-32 -rotate-90"
        align={{ text: "right" }}
      />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
          {/* Left Column: Graphics */}
          <ScrollAnimation
            direction="left"
            className="relative w-full flex items-center justify-center"
          >
            {/* Large Semi-Circle Background Element */}
            <div className="absolute hidden lg:block left-1/4 top-1/2 -translate-y-1/2 lg:w-112.5 lg:h-112.5 bg-primary rounded-l-full z-10 opacity-90"></div>

            {/* Main Image */}
            <div className="relative z-20 w-full h-full p-4 lg:p-0 flex justify-center lg:justify-end items-center drop-shadow-2xl">
              {data?.imageUrl ? (
                <Image
                  src={data.imageUrl}
                  alt="About Section Image"
                  width={600}
                  height={600}
                  className="max-h-full object-contain object-bottom w-auto transform hover:scale-103 transition-transform duration-300"
                  unoptimized
                />
              ) : (
                <Image
                  src={aboutUsImagePath}
                  alt="Running Athlete"
                  width={600}
                  height={600}
                  className="max-h-full object-contain object-bottom w-auto transform hover:scale-103 transition-transform duration-300"
                />
              )}
            </div>
          </ScrollAnimation>

          {/* Right Column: Content */}
          <div className="relative z-20 space-y-8 pl-0 lg:pl-10">
            <SectionTitle
              tag={data?.tag || "ABOUT FITFLOW PRO"}
              title={data?.title || "Empower Your Fitness Journey With Us"}
              subtitle={
                data?.subtitle ||
                "FitFlow Pro is more than just a tracking app. We provide the tools, insights, and community you need to sculpt the body you want and achieve your ultimate health goals."
              }
              align="left"
              className="max-w-xl mb-4"
            />

            {/* Features List */}
            <ScrollAnimation
              direction="right"
              staggerChildren={0.2}
              className="space-y-8 pt-2"
            >
              {/* Feature 1 */}
              <div className="flex gap-5 items-start">
                <div className="shrink-0 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Dumbbell className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-heading mb-2 text-foreground">
                    Smart Tracking
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed pr-4">
                    Monitor your workouts, nutrition, and progress with our
                    advanced analytics.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-5 items-start">
                <div className="shrink-0 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Activity className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold font-heading mb-2 text-foreground">
                    Expert Guidance
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed pr-4">
                    Access customized workout plans and expert advice tailored
                    to your goals.
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
