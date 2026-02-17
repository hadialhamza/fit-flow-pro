import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const AboutSection = () => {
  return (
    <section className="py-20 min-h-[60vh]">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Image Placeholder */}
          <div className="h-80 w-full bg-secondary/50 rounded-2xl flex items-center justify-center border-2 border-dashed border-muted">
            <span className="text-muted-foreground">About Image / Video</span>
          </div>

          {/* Right: Content */}
          <div>
            <SectionTitle
              tag="About Us"
              title="We Are More Than Just A Gym"
              subtitle="TODO: Write compelling story about the brand mission and vision."
              align="left"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
