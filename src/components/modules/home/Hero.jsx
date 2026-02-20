import Container from "@/components/ui/Container";
import HeroAnimations from "./hero/HeroAnimations";
import HeroMockup from "./hero/HeroMockup";

export default function Hero() {
  return (
    <section className="bg-background">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-24 lg:py-32">
          <HeroAnimations />
          <HeroMockup />
        </div>
      </Container>
    </section>
  );
}
