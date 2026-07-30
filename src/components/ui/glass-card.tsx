import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function GlassCard({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass rounded-[24px] shadow-[0_20px_60px_-25px_rgba(15,23,42,0.35)]",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}

export function SurfaceCard({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "bg-surface border border-border-soft rounded-[24px] shadow-[0_20px_50px_-30px_rgba(15,23,42,0.25)] transition-all duration-300",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
