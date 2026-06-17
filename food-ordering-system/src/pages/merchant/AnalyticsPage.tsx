// ============================================================
// 数据分析页 (商家端)
// ============================================================
import { useState, useEffect } from "react";
import { TrendingUp, Users, ShoppingCart, DollarSign, Star } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { getDashboardStatsApi } from "@/lib/api";
import type { DashboardStats } from "@/types";
import { BentoCard, BentoGrid } from "@/components/ui/aceternity/BentoGrid";
import { StatsSkeleton } from "@/components/ui/aceternity/Skeleton";

const categoryData = [
  { name: "川菜", value: 35, color: "#22d3ee" },
  { name: "粤菜", value: 25, color: "#8b5cf6" },
  { name: "火锅", value: 20, color: "#f97316" },
  { name: "轻食", value: 12, color: "#22c55e" },
  { name: "日料", value: 8, color: "#3b82f6" },
];

const radarData = [
  { subject: "口味", A: 95, fullMark: 100 },
  { subject: "服务", A: 88, fullMark: 100 },
  { subject: "速度", A: 82, fullMark: 100 },
  { subject: "包装", A: 90, fullMark: 100 },
  { subject: "价格", A: 78, fullMark: 100 },
];

export default function AnalyticsPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { getDashboardStatsApi().then((r) => { setStats(r.data); setLoading(false); }); }, []);

  if (loading) return <StatsSkeleton />;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">数据分析</h1>
        <p className="text-sm text-slate-400 mt-1">深入了解经营数据和用户行为</p>
      </div>

      <BentoGrid>
        <BentoCard colSpan={2}>
          <h3 className="text-sm font-semibold text-white mb-4">品类销售分布</h3>
          <div className="flex items-center gap-8">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value">
                  {categoryData.map((entry, idx) => <Cell key={idx} fill={entry.color} stroke="transparent" />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3 flex-1">
              {categoryData.map((c) => (
                <div key={c.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} /><span className="text-sm text-slate-300">{c.name}</span></div>
                  <span className="text-sm text-slate-400">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </BentoCard>

        <BentoCard>
          <h3 className="text-sm font-semibold text-white mb-4">综合评价</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.06)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#64748b", fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar name="评分" dataKey="A" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </BentoCard>

        <BentoCard colSpan={2}>
          <h3 className="text-sm font-semibold text-white mb-4">营收趋势详情</h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={stats?.revenueChart || []}>
              <defs><linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.2} /><stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#64748b", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "#0f172a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="amount" stroke="#8b5cf6" strokeWidth={2} fill="url(#analyticsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </BentoCard>

        <BentoCard>
          <h3 className="text-sm font-semibold text-white mb-4">关键指标</h3>
          <div className="space-y-4">
            {[
              { label: "平均客单价", value: `¥${stats?.todayRevenue ? Math.round(stats.todayRevenue / stats.todayOrders) : 0}`, icon: DollarSign },
              { label: "转化率", value: "12.8%", icon: TrendingUp },
              { label: "复购率", value: "35.2%", icon: Users },
              { label: "好评率", value: "98.5%", icon: Star },
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-white/[0.04]"><item.icon className="w-4 h-4 text-[#22d3ee]" /></div>
                  <span className="text-sm text-slate-300">{item.label}</span>
                </div>
                <span className="text-sm font-bold text-white">{item.value}</span>
              </div>
            ))}
          </div>
        </BentoCard>
      </BentoGrid>
    </div>
  );
}
