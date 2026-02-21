import Container from "@/components/ui/Container";
import HeroAnimations from "./hero/HeroAnimations";
import HeroMockup from "./hero/HeroMockup";

export default function Hero() {
  return (
    <section className="bg-background min-h-[80vh] flex items-center py-10 pt-30 md:pt-20">
      <Container>
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-[60%]">
            <HeroAnimations />
          </div>
          <div className="w-full lg:w-[40%]">
            <HeroMockup />
          </div>
        </div>
      </Container>
    </section>
  );
}
