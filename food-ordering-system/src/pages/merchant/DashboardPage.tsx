// ============================================================
// 商家 Dashboard - 数据概览
// ============================================================
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingCart, DollarSign, TrendingUp, Users, UtensilsCrossed, ArrowUpRight } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts";
import { getDashboardStatsApi } from "@/lib/api";
import type { DashboardStats } from "@/types";
import { StatsCard } from "@/components/ui/aceternity/StatsCard";
import { BentoCard, BentoGrid } from "@/components/ui/aceternity/BentoGrid";
import { StatsSkeleton } from "@/components/ui/aceternity/Skeleton";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass rounded-xl border border-white/[0.08] px-4 py-2.5 shadow-xl">
        <p className="text-xs text-slate-400">{label}</p>
        <p className="text-sm font-bold text-white">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStatsApi().then((res) => { setStats(res.data); setLoading(false); });
  }, []);

  if (loading) return <StatsSkeleton />;
  if (!stats) return null;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">数据概览</h1>
        <p className="text-sm text-slate-400 mt-1">实时监控你的业务数据</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard title="今日订单" value={stats.todayOrders} change={stats.orderGrowth} icon={<ShoppingCart className="w-5 h-5 text-[#22d3ee]" />} subtitle="较昨日" />
        <StatsCard title="今日营收" value={`¥${stats.todayRevenue.toLocaleString()}`} change={stats.revenueGrowth} icon={<DollarSign className="w-5 h-5 text-[#8b5cf6]" />} subtitle="较昨日" />
        <StatsCard title="活跃用户" value={stats.activeUsers.toLocaleString()} change={5.2} icon={<Users className="w-5 h-5 text-[#3b82f6]" />} subtitle="较昨日" />
        <StatsCard title="菜品数量" value={stats.totalDishes} change={-2.1} icon={<UtensilsCrossed className="w-5 h-5 text-emerald-400" />} subtitle="较昨日" />
      </div>

      {/* Charts */}
      <BentoGrid className="mb-6">
        {/* Revenue Chart */}
        <BentoCard colSpan={2} rowSpan={2}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-semibold text-white">营收趋势</h3>
              <p className="text-xs text-slate-500 mt-0.5">近7天营收变化</p>
            </div>
            <div className="flex items-center gap-1 text-emerald-400 text-xs font-medium"><TrendingUp className="w-3.5 h-3.5" />+8.3%</div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={stats.revenueChart}>
              <defs><linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22d3ee" stopOpacity={0.2} /><stop offset="100%" stopColor="#22d3ee" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="amount" stroke="#22d3ee" strokeWidth={2} fill="url(#revGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </BentoCard>

        {/* Order Chart */}
        <BentoCard>
          <h3 className="text-sm font-semibold text-white mb-6">订单量趋势</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={stats.orderChart}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="#8b5cf6" radius={[6, 6, 0, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </BentoCard>

        {/* Popular Dishes */}
        <BentoCard>
          <h3 className="text-sm font-semibold text-white mb-4">热门菜品 Top 5</h3>
          <div className="space-y-3">
            {stats.popularDishes.map((d, i) => (
              <div key={d.name} className="flex items-center gap-3">
                <span className={i < 3 ? "text-[#22d3ee] font-bold text-sm w-6" : "text-slate-500 text-sm w-6"}>#{i + 1}</span>
                <div className="flex-1 flex items-center justify-between">
                  <span className="text-sm text-slate-300">{d.name}</span>
                  <span className="text-xs text-slate-500">{d.sales}单</span>
                </div>
                <div className="w-20 h-1 rounded-full bg-white/[0.04] overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6]" style={{ width: `${(d.sales / stats.popularDishes[0].sales) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </BentoCard>
      </BentoGrid>
    </div>
  );
}
