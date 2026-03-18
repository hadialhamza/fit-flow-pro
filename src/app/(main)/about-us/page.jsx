import Container from "@/components/ui/Container";
import React from "react";
import PageHeader from "../_components/PageHeader";

export const metadata = {
  title: "About Us",
  description:
    "Learn more about FitFlow Pro and our mission to revolutionize fitness tracking.",
};

export default function AboutUs() {
  return (
    <main>
      <PageHeader
        title="About FitFlow Pro"
        imageSrc="/assets/page/about-page.svg"
        icon1="https://cdn-icons-png.flaticon.com/512/17551/17551871.png"
        icon2="https://cdn-icons-png.flaticon.com/512/2307/2307896.png"
      />
      <Container className="py-20">
        <div className="max-w-4xl mx-auto space-y-12">
          <section className="space-y-6">
            <h2 className="text-3xl font-bold">Our Vision</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At FitFlow Pro, we believe that fitness should be accessible,
              measurable, and motivating. Our platform is designed to take the
              guesswork out of your training, providing you with the tools you
              need to reach your peak performance.
            </p>
          </section>

          <section className="space-y-6">
            <h2 className="text-3xl font-bold">The Tactical Edge</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Whether you&apos;re a professional athlete or just starting your
              journey, our tactical dashboard and real-time metrics give you the
              edge you need to stay ahead of your goals.
            </p>
          </section>
        </div>
      </Container>
    </main>
  );
}
