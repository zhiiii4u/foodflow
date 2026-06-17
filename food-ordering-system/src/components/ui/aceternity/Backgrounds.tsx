// ============================================================
// AuroraBackground - 极光背景效果
// ============================================================
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function AuroraBackground({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-[#020617]", className)}>
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#22d3ee]/[0.03] blur-[120px] animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-[#8b5cf6]/[0.04] blur-[120px] animate-pulse" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#3b82f6]/[0.02] blur-[150px]" />
      </div>
      {children}
    </div>
  );
}

// ============================================================
// GridBackground - 网格背景
// ============================================================
export function GridBackground({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {children}
    </div>
  );
}
