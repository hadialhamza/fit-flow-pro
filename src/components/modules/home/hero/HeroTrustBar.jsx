"use client";

import { useInView } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { Star } from "lucide-react";

function useCountUp(target, duration = 1200) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return { count, ref };
}

const avatarData = [
  { initial: "J", color: "from-emerald-400 to-emerald-600" },
  { initial: "S", color: "from-orange-400 to-orange-600" },
  { initial: "M", color: "from-sky-400 to-sky-600" },
  { initial: "R", color: "from-violet-400 to-violet-600" },
  { initial: "K", color: "from-pink-400 to-pink-600" },
];

export default function HeroTrustBar() {
  const { count, ref } = useCountUp(10000);

  return (
    <div ref={ref} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
      <div className="flex items-center gap-3">
        <div className="flex -space-x-2">
          {avatarData.map((a, i) => (
            <div
              key={i}
              className={`w-7 h-7 rounded-full bg-linear-to-br ${a.color} border-2 border-background flex items-center justify-center text-white text-[10px] font-bold`}
            >
              {a.initial}
            </div>
          ))}
        </div>
        <div>
          <p className="text-sm font-bold text-foreground leading-none">
            {count.toLocaleString()}+ Users
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Active this month
          </p>
        </div>
      </div>

      <div className="hidden sm:block w-px h-7 bg-border" />

      <div className="flex items-center gap-1.5">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((s) => (
            <Star key={s} className="w-3.5 h-3.5 fill-accent text-accent" />
          ))}
        </div>
        <span className="text-sm font-bold text-foreground">4.9</span>
        <span className="text-xs text-muted-foreground">/ 5.0</span>
      </div>

      <div className="hidden sm:block w-px h-7 bg-border" />

      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        <span className="text-xs text-muted-foreground">
          No credit card required
        </span>
      </div>
    </div>
  );
}
