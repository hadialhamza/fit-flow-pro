import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const PricingSection = () => {
  return (
    <section className="py-24 bg-secondary/30 min-h-[70vh]">
      <Container>
        <SectionTitle
          tag="Membership"
          title="Flexible Pricing Plans"
          subtitle="Choose the plan that fits your lifestyle and goals."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {/* Pricing Cards Placeholder */}
          {["Basic", "Pro", "Elite"].map((plan) => (
            <div
              key={plan}
              className="h-96 bg-background rounded-2xl border border-border shadow-sm flex flex-col items-center justify-center"
            >
              <h3 className="text-2xl font-bold">{plan} Plan</h3>
              <p className="text-sm text-muted-foreground mt-2">
                TODO: Add Pricing Details
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PricingSection;
