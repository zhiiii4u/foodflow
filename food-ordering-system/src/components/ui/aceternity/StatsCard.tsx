// ============================================================
// StatsCard - 统计卡片
// ============================================================
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: ReactNode;
  className?: string;
  subtitle?: string;
}

export function StatsCard({ title, value, change, icon, className, subtitle }: StatsCardProps) {
  const trendIcon = change === undefined ? null : change > 0 ? <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> : change < 0 ? <TrendingDown className="w-3.5 h-3.5 text-red-400" /> : <Minus className="w-3.5 h-3.5 text-slate-400" />;

  return (
    <motion.div
      whileHover={{ y: -2, scale: 1.02, transition: { duration: 0.2 } }}
      className={cn(
        "glass rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-xl p-5",
        "hover:border-white/[0.12] hover:shadow-[0_0_30px_rgba(34,211,238,0.05)] transition-all duration-300",
        className
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
          {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
        </div>
        <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]">{icon}</div>
      </div>
      {change !== undefined && (
        <div className="mt-3 flex items-center gap-1.5 text-xs">
          {trendIcon}
          <span className={cn(change > 0 ? "text-emerald-400" : change < 0 ? "text-red-400" : "text-slate-400")}>
            {change > 0 ? "+" : ""}{change}%
          </span>
          <span className="text-slate-500">vs 昨日</span>
        </div>
      )}
    </motion.div>
  );
}
