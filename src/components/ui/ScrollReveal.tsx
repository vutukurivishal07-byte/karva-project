"use client";

import { useEffect, useRef, useState } from "react";

type Direction = "up" | "down" | "left" | "right";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  direction?: Direction;
  distance?: number;
  duration?: number;
  once?: boolean;
  threshold?: number;
  as?: React.ElementType;
  className?: string;
}

const offset: Record<Direction, string> = {
  up: "translateY({d}px)",
  down: "translateY(-{d}px)",
  left: "translateX({d}px)",
  right: "translateX(-{d}px)",
};

function getInitialTransform(direction: Direction, distance: number): string {
  return offset[direction].replace("{d}", String(distance));
}

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  distance = 24,
  duration = 600,
  once = true,
  threshold = 0.15,
  as: Component = "div",
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [isRevealed, setIsRevealed] = useState(prefersReducedMotion());
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
    if (prefersReducedMotion()) {
      setIsRevealed(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsRevealed(true);
            if (once) {
              observer.unobserve(element);
            }
          } else if (!once) {
            setIsRevealed(false);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -50px 0px" }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [once, threshold]);

  const transitionStyle: React.CSSProperties = reducedMotion
    ? {}
    : {
        opacity: isRevealed ? 1 : 0,
        transform: isRevealed ? "none" : getInitialTransform(direction, distance),
        transition: `opacity ${duration}ms ease-out, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1)`,
        transitionDelay: `${delay}ms`,
        willChange: isRevealed ? "auto" : "opacity, transform",
      };

  return (
    <Component
      ref={ref as React.RefObject<HTMLElement>}
      className={className}
      style={transitionStyle}
    >
      {children}
    </Component>
  );
}
