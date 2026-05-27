"use client";



import { motion, useReducedMotion } from "framer-motion";

import { type ReactNode } from "react";

import { cn } from "@/lib/utils";



const easePremium = [0.22, 0.03, 0.26, 1] as const;



interface FadeInProps {

  children: ReactNode;

  className?: string;

  delay?: number;

  direction?: "up" | "none";

}



export function FadeIn({

  children,

  className,

  delay = 0,

  direction = "up",

}: FadeInProps) {

  const prefersReducedMotion = useReducedMotion();



  if (prefersReducedMotion) {

    return <div className={className}>{children}</div>;

  }



  return (

    <motion.div

      className={cn(className)}

      initial={{

        opacity: 0,

        y: direction === "up" ? 24 : 0,

      }}

      whileInView={{

        opacity: 1,

        y: 0,

      }}

      viewport={{ once: true, margin: "-80px" }}

      transition={{

        duration: 0.65,

        delay,

        ease: easePremium,

      }}

    >

      {children}

    </motion.div>

  );

}



interface StaggerContainerProps {

  children: ReactNode;

  className?: string;

  stagger?: number;

}



export function StaggerContainer({

  children,

  className,

  stagger = 0.08,

}: StaggerContainerProps) {

  const prefersReducedMotion = useReducedMotion();



  if (prefersReducedMotion) {

    return <div className={className}>{children}</div>;

  }



  return (

    <motion.div

      className={className}

      initial="hidden"

      whileInView="visible"

      viewport={{ once: true, margin: "-80px" }}

      variants={{

        hidden: {},

        visible: {

          transition: { staggerChildren: stagger, delayChildren: 0.05 },

        },

      }}

    >

      {children}

    </motion.div>

  );

}



export function StaggerItem({

  children,

  className,

}: {

  children: ReactNode;

  className?: string;

}) {

  const prefersReducedMotion = useReducedMotion();



  if (prefersReducedMotion) {

    return <div className={className}>{children}</div>;

  }



  return (

    <motion.div

      className={className}

      variants={{

        hidden: { opacity: 0, y: 20 },

        visible: {

          opacity: 1,

          y: 0,

          transition: { duration: 0.55, ease: easePremium },

        },

      }}

    >

      {children}

    </motion.div>

  );

}

