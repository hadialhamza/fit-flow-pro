import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const CTASection = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground mt-auto">
      <Container>
        <div className="flex flex-col items-center text-center space-y-6">
          <SectionTitle
            titleClassName="text-white"
            subtitleClassName="text-white/80"
            title="Ready to Start Your Journey?"
            subtitle="Join FitFlow Pro today and get access to exclusive features."
            align="center"
          />
          <div className="p-4 border border-dashed border-white/50 rounded-lg">
            <span className="text-sm font-mono">
              Button Component Will Go Here
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CTASection;
