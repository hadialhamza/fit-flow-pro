import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const FeaturesSection = () => {
  return (
    <section className="py-24 bg-secondary/20 min-h-[70vh]">
      <Container>
        <SectionTitle
          tag="Why Choose Us"
          title="Premium Features for Pro Users"
          subtitle="Discover what makes FitFlow Pro the best choice for your fitness journey."
          align="center"
        />

        {/* Grid Placeholder */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-48 bg-background rounded-xl border border-dashed border-border flex items-center justify-center"
            >
              <span className="text-muted-foreground">Feature Card {item}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FeaturesSection;
