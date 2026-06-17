// ============================================================
// GlassCard - 玻璃态卡片 (Aceternity 风格)
// ============================================================
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: "cyan" | "purple" | "none";
  onClick?: () => void;
  padding?: "sm" | "md" | "lg";
}

const paddingMap = { sm: "p-4", md: "p-6", lg: "p-8" };

export function GlassCard({ children, className, hover = true, glow = "none", onClick, padding = "md" }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, scale: 1.01, transition: { duration: 0.2 } } : undefined}
      className={cn(
        "glass rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl transition-all duration-300",
        paddingMap[padding],
        hover && "cursor-pointer hover:border-white/[0.12] hover:bg-white/[0.04]",
        glow === "cyan" && "hover:shadow-[0_0_30px_rgba(34,211,238,0.1)]",
        glow === "purple" && "hover:shadow-[0_0_30px_rgba(139,92,246,0.1)]",
        className
      )}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
}
