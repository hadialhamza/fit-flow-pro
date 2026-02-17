import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";

const WorkoutPrograms = () => {
  return (
    <section className="py-24 min-h-[80vh]">
      <Container>
        <SectionTitle
          tag="Our Programs"
          title="Explore Our Trending Workouts"
          subtitle="From Yoga to Bodybuilding, we have everything you need."
          align="left"
        />

        <div className="mt-10 p-10 border-2 border-dashed border-primary/20 rounded-2xl bg-primary/5 text-center">
          <p className="text-lg font-medium">
            TODO: Implement Carousel / Slider for Workout Cards
          </p>
        </div>
      </Container>
    </section>
  );
};

export default WorkoutPrograms;
