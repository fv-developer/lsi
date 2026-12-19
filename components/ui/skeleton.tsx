import React from "react";
import { cn } from "@/lib/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "light" | "dark";
}

export function Skeleton({
  className,
  variant = "light",
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-lg",
        variant === "dark" ? "skeleton-shimmer-dark" : "skeleton-shimmer",
        className
      )}
      {...props}
    />
  );
}

export default Skeleton;
