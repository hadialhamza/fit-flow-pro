import Container from "@/components/ui/Container";

const StatsSection = () => {
  return (
    <section className="py-12 bg-primary/5 border-b border-border">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {/* Placeholder for Stats */}
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="p-4 border border-dashed border-border rounded-lg"
            >
              <h3 className="text-3xl font-bold text-primary">00+</h3>
              <p className="text-sm text-muted-foreground">Stat Label {item}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default StatsSection;
