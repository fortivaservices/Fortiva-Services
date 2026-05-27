import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "narrow" | "wide";
}

export function Container({
  children,
  className,
  size = "wide",
}: ContainerProps) {
  return (
    <div
      className={cn(
        size === "narrow" ? "container-narrow" : "container-wide",
        className,
      )}
    >
      {children}
    </div>
  );
}
