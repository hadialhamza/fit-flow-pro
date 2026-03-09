"use client";

import React, { useEffect, useRef } from "react";
import { animate, useInView } from "motion/react";
import { cn } from "@/lib/utils";

const AnimatedCounter = ({ from = 0, to, duration = 2, className }) => {
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView && nodeRef.current) {
      const controls = animate(from, to, {
        duration: duration,
        onUpdate(value) {
          if (nodeRef.current) {
            nodeRef.current.textContent = Math.round(value).toString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [from, to, duration, isInView]);

  return (
    <span ref={nodeRef} className={cn("", className)}>
      {from}
    </span>
  );
};

export default AnimatedCounter;
