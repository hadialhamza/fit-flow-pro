import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import ScrollAnimation from "@/components/ui/ScrollAnimation";
import { ArrowRight, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const posts = [
  {
    title: "The Role of Micronutrients in Muscle Hypertrophy",
    category: "Nutrition",
    date: "Sep 15, 2026",
    image: "/assets/svg/feature3.svg",
    gradient: "from-blue-500/20 to-transparent"
  },
  {
    title: "Mastering the Squat: Biomechanics & Form Corrections",
    category: "Training",
    date: "Sep 12, 2026",
    image: "/assets/svg/feature4.svg",
    gradient: "from-primary/20 to-transparent"
  },
  {
    title: "Intermittent Fasting: Data-Driven Performance Results",
    category: "Science",
    date: "Sep 10, 2026",
    image: "/assets/svg/feature5.svg",
    gradient: "from-amber-500/20 to-transparent"
  },
  {
    title: "Sleep Optimization: The Ultimate Recovery Protocol",
    category: "Recovery",
    date: "Sep 08, 2026",
    image: "/assets/svg/feature6.svg",
    gradient: "from-violet-500/20 to-transparent"
  },
  {
    title: "Digital Health Tracking: Why Precision Matters",
    category: "Tech",
    date: "Sep 05, 2026",
    image: "/assets/svg/feature2.svg",
    gradient: "from-cyan-500/20 to-transparent"
  },
  {
    title: "The Psychology of Streaks: Behavioral Habit Design",
    category: "Mindset",
    date: "Sep 02, 2026",
    image: "/assets/svg/feature1.svg",
    gradient: "from-rose-500/20 to-transparent"
  },
];

const BlogGrid = () => {
  return (
    <section className="py-24">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, idx) => (
            <ScrollAnimation
              key={post.title}
              direction="up"
              delay={idx * 0.1}
            >
              <div className="group h-full bg-background rounded-[2.5rem] border border-border/50 overflow-hidden hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 flex flex-col">
                {/* Image Section */}
                <div className="relative aspect-video w-full overflow-hidden">
                   <div className={cn("absolute inset-0 bg-linear-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10", post.gradient)} />
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-4 py-1 rounded-full bg-background/90 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-primary border border-primary/20">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-muted-foreground text-[10px] font-bold uppercase tracking-widest mb-4">
                    <Calendar size={12} className="text-primary" />
                    <span>{post.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold leading-tight mb-4 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  
                  <div className="mt-auto pt-6">
                    <div className="flex items-center text-xs font-black uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary transition-all duration-300 gap-2 cursor-pointer">
                        Initiate Reading
                        <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
        
        {/* Load More Button Style (Simplified) */}
        <div className="mt-20 text-center">
            <button className="px-10 py-4 rounded-full border border-border/50 hover:bg-primary hover:border-primary hover:text-primary-foreground font-black text-xs uppercase tracking-widest transition-all duration-300">
                Sync More Articles
            </button>
        </div>
      </Container>
    </section>
  );
};

export default BlogGrid;
