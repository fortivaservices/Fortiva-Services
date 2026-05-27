import { type ReactNode } from "react";

import { cn } from "@/lib/utils";



interface DarkSectionProps {

  children: ReactNode;

  className?: string;

  as?: "section" | "footer" | "div";

}



export function DarkSection({

  children,

  className,

  as: Tag = "section",

}: DarkSectionProps) {

  return (

    <Tag className={cn("dark-section", className)}>

      <div className="dark-section-glow" aria-hidden />

      <div className="dark-section-inner">{children}</div>

    </Tag>

  );

}

