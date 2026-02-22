"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function TypewriterText({
  texts,
  className,
  typingSpeed = 60,
  deletingSpeed = 30,
  delayBetween = 3000,
}) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState(texts[0]);
  const [phase, setPhase] = useState("idle");

  useEffect(() => {
    let timeout;

    if (phase === "idle") {
      timeout = setTimeout(() => {
        setPhase("deleting");
      }, delayBetween);
    } else if (phase === "deleting") {
      if (currentText === "") {
        setPhase("typing");
        setCurrentTextIndex((prev) => (prev + 1) % texts.length);
      } else {
        timeout = setTimeout(() => {
          setCurrentText(currentText.slice(0, -1));
        }, deletingSpeed);
      }
    } else if (phase === "typing") {
      const fullText = texts[currentTextIndex];
      if (currentText === fullText) {
        setPhase("idle");
      } else {
        timeout = setTimeout(() => {
          setCurrentText(fullText.slice(0, currentText.length + 1));
        }, typingSpeed);
      }
    }

    return () => clearTimeout(timeout);
  }, [
    currentText,
    phase,
    currentTextIndex,
    texts,
    typingSpeed,
    deletingSpeed,
    delayBetween,
  ]);

  return (
    <span className={cn("inline", className)}>
      <span>{currentText}</span>
      <span className="animate-pulse ml-0.5 opacity-80 font-light text-primary">
        |
      </span>
    </span>
  );
}
