import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const HeroSection = () => {
  return (
    <section className="relative flex items-center min-h-[85vh] bg-secondary/30 border-b border-border/50">
      <Container>
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          <SectionTitle
            tag="Welcome to FitFlow Pro"
            title="Transform Your Body, Transform Your Life"
            subtitle="TODO: Implement Hero Slider / Video Background here. Add primary CTA buttons."
            align="center"
          />

          {/* Developer Note */}
          <div className="p-8 border-2 border-dashed border-primary/30 rounded-xl bg-primary/5 w-full max-w-2xl">
            <p className="text-sm font-mono text-muted-foreground">
              🚧 Team: Replace this block with Hero Image/3D Element
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
