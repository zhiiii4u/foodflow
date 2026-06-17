// ============================================================
// 配送管理页 (商家端)
// ============================================================
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Truck, Star, Phone, UserCheck, UserX, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { getRidersApi, getOrdersApi } from "@/lib/api";
import type { Rider, Order } from "@/types";
import { GlassCard } from "@/components/ui/aceternity/GlassCard";
import { TableSkeleton } from "@/components/ui/aceternity/Skeleton";

export default function DeliveryManagePage() {
  const [riders, setRiders] = useState<Rider[]>([]);
  const [pendingOrders, setPendingOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getRidersApi(), getOrdersApi({ status: "accepted", pageSize: 20 })]).then(([rRes, oRes]) => {
      setRiders(rRes.data || []);
      setPendingOrders(oRes.data?.list || []);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="space-y-4"><TableSkeleton rows={3} /><TableSkeleton rows={2} /></div>;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">配送管理</h1>
        <p className="text-sm text-slate-400 mt-1">管理配送员和订单分配</p>
      </div>

      {/* Riders */}
      <h2 className="text-lg font-semibold text-white mb-4">配送员列表</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8">
        {riders.map((rider) => (
          <GlassCard key={rider.id} padding="md" className="text-center">
            <div className={cn("w-14 h-14 mx-auto rounded-full flex items-center justify-center text-white text-lg font-bold mb-3",
              rider.status === "available" ? "bg-emerald-400/20 text-emerald-400 border border-emerald-400/30" :
              rider.status === "busy" ? "bg-amber-400/20 text-amber-400 border border-amber-400/30" :
              "bg-slate-500/20 text-slate-500 border border-slate-500/30"
            )}>{rider.name.charAt(0)}</div>
            <h4 className="text-sm font-semibold text-white">{rider.name}</h4>
            <div className="flex items-center justify-center gap-1 mt-1">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="text-xs text-slate-400">{rider.rating}</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-1 flex items-center justify-center gap-1">
              <Phone className="w-3 h-3" />{rider.phone}
            </p>
            <div className="mt-3 flex items-center justify-center gap-1.5">
              <Circle className={cn("w-2 h-2 fill-current", rider.status === "available" ? "text-emerald-400" : rider.status === "busy" ? "text-amber-400" : "text-slate-500")} />
              <span className="text-[10px] text-slate-500">
                {rider.status === "available" ? "空闲" : rider.status === "busy" ? `配送中 (${rider.currentOrders}单)` : "离线"}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Pending Assign Orders */}
      <h2 className="text-lg font-semibold text-white mb-4">待分配订单</h2>
      <div className="glass rounded-2xl border border-white/[0.06] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/[0.04]">
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">订单号</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">门店</th>
              <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">地址</th>
              <th className="text-right py-3 px-4 text-xs font-medium text-slate-500">金额</th>
              <th className="text-center py-3 px-4 text-xs font-medium text-slate-500">操作</th>
            </tr>
          </thead>
          <tbody>
            {pendingOrders.length === 0 ? (
              <tr><td colSpan={5} className="py-12 text-center text-slate-500">暂无待分配订单</td></tr>
            ) : pendingOrders.map((order) => (
              <tr key={order.id} className="border-b border-white/[0.02]">
                <td className="py-3 px-4 text-xs font-mono text-slate-300">{order.id}</td>
                <td className="py-3 px-4 text-slate-300">{order.storeName}</td>
                <td className="py-3 px-4 text-xs text-slate-500">{order.deliveryAddress?.slice(0, 15)}...</td>
                <td className="py-3 px-4 text-right font-semibold text-white">¥{order.finalAmount}</td>
                <td className="py-3 px-4 text-center">
                  <select
                    className="px-3 py-1.5 rounded-lg border border-white/[0.08] bg-white/[0.02] text-xs text-white outline-none"
                    onChange={(e) => { if (e.target.value) alert(`已分配配送员: ${e.target.value} (模拟)`); }}
                    defaultValue=""
                  >
                    <option value="" className="bg-[#0f172a]">分配配送员</option>
                    {riders.filter((r) => r.status === "available").map((r) => (
                      <option key={r.id} value={r.name} className="bg-[#0f172a]">{r.name}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
