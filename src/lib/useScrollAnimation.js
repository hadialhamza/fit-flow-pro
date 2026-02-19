import { useEffect, useRef } from "react";

/**
 * Hook for triggering animations when elements come into view
 * @param {Object} options - Configuration options
 * @param {number} options.threshold - Intersection threshold (0-1)
 * @param {string} options.margin - Margin around intersection
 * @returns {Object} - { ref, isVisible }
 */
export const useScrollAnimation = (options = {}) => {
  const ref = useRef(null);
  const { threshold = 0.15, margin = "0px" } = options;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Add visible class when element comes into view
          element.classList.add("animate-scroll-in");
          // Optionally stop observing after animation triggers
          observer.unobserve(element);
        }
      },
      {
        threshold,
        rootMargin: margin,
      },
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, margin]);

  return { ref };
};
