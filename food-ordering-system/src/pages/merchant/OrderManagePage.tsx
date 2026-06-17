// ============================================================
// 订单管理页 (商家端)
// ============================================================
import { useState, useEffect, useCallback, useMemo } from "react";
import { cn } from "@/lib/utils";
import { getOrdersApi, updateOrderStatusApi } from "@/lib/api";
import type { Order, OrderStatus } from "@/types";
import { SearchBar } from "@/components/shared/SearchBar";

const tabs: { key: string; label: string }[] = [
  { key: "", label: "全部" },
  { key: "pending", label: "待支付" },
  { key: "accepted", label: "已接单" },
  { key: "delivering", label: "配送中" },
  { key: "completed", label: "已完成" },
  { key: "cancelled", label: "已取消" },
];

const STATUS_LABEL: Record<string, string> = {
  pending: "待支付", accepted: "已接单", delivering: "配送中",
  completed: "已完成", cancelled: "已取消",
};
const STATUS_COLOR: Record<string, string> = {
  pending: "text-amber-400 bg-amber-400/10",
  accepted: "text-cyan-400 bg-cyan-400/10",
  delivering: "text-blue-400 bg-blue-400/10",
  completed: "text-emerald-400 bg-emerald-400/10",
  cancelled: "text-slate-500 bg-slate-500/10",
};
const STATUS_FLOW: Record<string, string[]> = {
  pending: ["accepted", "cancelled"],
  accepted: ["delivering", "cancelled"],
  delivering: ["completed"],
  completed: [],
  cancelled: [],
};

export default function OrderManagePage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("");
  const [search, setSearch] = useState("");

  const loadOrders = useCallback(() => {
    setLoading(true);
    setError("");
    getOrdersApi({ status: activeTab || undefined, pageSize: 100 })
      .then((res) => {
        const list = res?.data?.list;
        setOrders(Array.isArray(list) ? list : []);
      })
      .catch((err: unknown) => {
        console.error("Failed to load orders:", err);
        setError(err instanceof Error ? err.message : String(err));
      })
      .finally(() => setLoading(false));
  }, [activeTab]);

  useEffect(() => { loadOrders(); }, [loadOrders]);

  const handleStatusChange = useCallback(async (orderId: string, status: OrderStatus) => {
    try {
      await updateOrderStatusApi(orderId, status);
      setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status } : o));
    } catch (err) {
      console.error("Failed to update order status:", err);
    }
  }, []);

  const filtered = useMemo(() => {
    if (!search) return orders;
    const s = search.toLowerCase();
    return orders.filter((o) =>
      String(o.id).toLowerCase().includes(s) ||
      (o.storeName || "").toLowerCase().includes(s)
    );
  }, [orders, search]);

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">订单管理</h1>
        <p className="text-sm text-slate-400 mt-1">查看和处理所有用户订单</p>
      </div>

      {/* Error banner */}
      {error && (
        <div className="mb-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          加载失败：{error}
          <button onClick={loadOrders} className="ml-3 underline hover:text-red-300">重试</button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto mb-4 no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all",
              activeTab === tab.key
                ? "bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30"
                : "text-slate-400 hover:text-white border border-white/[0.04] hover:border-white/[0.1]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="mb-4">
        <SearchBar value={search} onChange={setSearch} placeholder="搜索订单号或商家..." />
      </div>

      {/* Content */}
      <div className="glass rounded-2xl border border-white/[0.06] overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="w-6 h-6 border-2 border-[#22d3ee]/30 border-t-[#22d3ee] rounded-full animate-spin" />
            <span className="ml-3 text-sm text-slate-400">加载中...</span>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-slate-400 text-sm">
              {orders.length === 0 ? "暂无订单数据" : "没有匹配的订单"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/[0.04]">
                  <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">订单号</th>
                  <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">门店</th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-slate-500">金额</th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-slate-500">状态</th>
                  <th className="text-right py-3 px-4 text-xs font-medium text-slate-500">时间</th>
                  <th className="text-center py-3 px-4 text-xs font-medium text-slate-500">操作</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((order) => (
                  <tr key={order.id} className="border-b border-white/[0.02] hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="text-xs font-mono text-slate-300">{String(order.id)}</span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-300">{order.storeName || "-"}</td>
                    <td className="py-3.5 px-4 text-right">
                      <span className="text-sm font-semibold text-white">
                        ¥{(order.finalAmount ?? 0).toFixed(2)}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className={cn("px-2.5 py-1 rounded-lg text-[10px] font-medium", STATUS_COLOR[order.status] || "text-slate-400 bg-slate-400/10")}>
                        {STATUS_LABEL[order.status] || order.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right text-xs text-slate-500">
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString("zh-CN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "-"}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        {(STATUS_FLOW[order.status] || []).map((nextStatus) => (
                          <button
                            key={nextStatus}
                            onClick={() => handleStatusChange(order.id, nextStatus as OrderStatus)}
                            className={cn(
                              "px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors",
                              nextStatus === "cancelled"
                                ? "text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20"
                                : "text-[#22d3ee] hover:bg-[#22d3ee]/10 border border-transparent hover:border-[#22d3ee]/20"
                            )}
                          >
                            {STATUS_LABEL[nextStatus] || nextStatus}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
