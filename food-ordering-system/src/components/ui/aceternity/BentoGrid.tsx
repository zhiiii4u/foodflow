// ============================================================
// BentoGrid - Bento 网格布局 (Aceternity 风格)
// ============================================================
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-min", className)}>{children}</div>;
}

interface BentoCardProps {
  children: ReactNode;
  className?: string;
  colSpan?: 1 | 2 | 3;
  rowSpan?: 1 | 2;
}

export function BentoCard({ children, className, colSpan = 1, rowSpan = 1 }: BentoCardProps) {
  return (
    <div
      className={cn(
        "glass rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl p-6 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.04]",
        colSpan === 2 && "lg:col-span-2",
        colSpan === 3 && "lg:col-span-3",
        rowSpan === 2 && "lg:row-span-2",
        className
      )}
    >
      {children}
    </div>
  );
}
