"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface HeroParallaxProps {
  src: string;
  alt?: string;
  className?: string;
}

export function HeroParallax({ src, alt = "", className }: HeroParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [0.18, 0.08]);

  if (prefersReducedMotion) {
    return (
      <div ref={ref} className={className} aria-hidden>
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="42vw"
          className="object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent" />
      </div>
    );
  }

  return (
    <div ref={ref} className={className} aria-hidden>
      <motion.div className="absolute inset-0" style={{ y, opacity }}>
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="42vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/90 to-transparent" />
    </div>
  );
}
