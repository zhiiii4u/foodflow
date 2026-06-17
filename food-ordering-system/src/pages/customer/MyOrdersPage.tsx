// ============================================================
// 我的订单页 (用户端)
// ============================================================
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Package, Clock, Truck, CheckCircle2, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { getOrdersApi } from "@/lib/api";
import type { Order } from "@/types";
import { OrderTable } from "@/components/shared/OrderTable";
import { TableSkeleton } from "@/components/ui/aceternity/Skeleton";

const tabs = [
  { key: "", label: "全部", icon: Package },
  { key: "pending", label: "待支付", icon: Clock },
  { key: "delivering", label: "配送中", icon: Truck },
  { key: "completed", label: "已完成", icon: CheckCircle2 },
  { key: "cancelled", label: "已取消", icon: XCircle },
];

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("");

  useEffect(() => {
    async function load() {
      setLoading(true);
      const res = await getOrdersApi({ status: activeTab });
      setOrders(res.data?.list || []);
      setLoading(false);
    }
    load();
  }, [activeTab]);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">我的订单</h1>
        <p className="text-sm text-slate-400 mt-1">查看和管理你的所有订单</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto mb-6 no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
              activeTab === tab.key
                ? "bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30"
                : "text-slate-400 hover:text-white border border-white/[0.04] hover:border-white/[0.1]"
            )}
          >
            <tab.icon className="w-4 h-4" />{tab.label}
          </button>
        ))}
      </div>

      {/* Order List */}
      <div className="glass rounded-2xl border border-white/[0.06] overflow-hidden">
        {loading ? <div className="p-6"><TableSkeleton rows={4} /></div> :
          <OrderTable orders={orders} showActions={false} />
        }
      </div>
    </div>
  );
}
