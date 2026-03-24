import React from "react";
import Container from "@/components/ui/Container";
import { cn } from "@/lib/utils";

const categories = [
  "All Articles",
  "Nutrition Science",
  "Training Protocols",
  "Recovery Lab",
  "Mindset & Habits",
  "Tech Updates",
];

const BlogCategories = () => {
  return (
    <section className="py-12 border-y border-border/50 bg-muted/20">
      <Container>
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category, idx) => (
            <button
              key={category}
              className={cn(
                "px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border",
                idx === 0
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                  : "bg-background border-border hover:border-primary/50 text-muted-foreground hover:text-primary"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default BlogCategories;
