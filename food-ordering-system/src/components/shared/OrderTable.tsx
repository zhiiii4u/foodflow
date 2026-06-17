// ============================================================
// OrderTable - 订单表格组件
// ============================================================
import { motion } from "framer-motion";
import { cn, formatPrice, formatDate, getStatusLabel, getStatusColor } from "@/lib/utils";
import type { Order, OrderStatus } from "@/types";

interface OrderTableProps {
  orders: Order[];
  onStatusChange?: (orderId: string, status: OrderStatus) => void;
  showActions?: boolean;
  compact?: boolean;
}

const statusFlow: Record<OrderStatus, OrderStatus[]> = {
  pending: ["accepted", "cancelled"],
  accepted: ["delivering", "cancelled"],
  delivering: ["completed"],
  completed: [],
  cancelled: [],
};

export function OrderTable({ orders, onStatusChange, showActions = true, compact }: OrderTableProps) {
  if (orders.length === 0) return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <p className="text-slate-400">暂无订单数据</p>
    </div>
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/[0.04]">
            <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">订单号</th>
            {!compact && <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">门店</th>}
            <th className="text-left py-3 px-4 text-xs font-medium text-slate-500">商品</th>
            <th className="text-right py-3 px-4 text-xs font-medium text-slate-500">金额</th>
            <th className="text-center py-3 px-4 text-xs font-medium text-slate-500">状态</th>
            {!compact && <th className="text-right py-3 px-4 text-xs font-medium text-slate-500">时间</th>}
            {showActions && <th className="text-center py-3 px-4 text-xs font-medium text-slate-500">操作</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((order, idx) => (
            <motion.tr
              key={order.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="border-b border-white/[0.02] hover:bg-white/[0.02] transition-colors"
            >
              <td className="py-3.5 px-4">
                <span className="text-xs font-mono text-slate-300">{order.id}</span>
              </td>
              {!compact && <td className="py-3.5 px-4 text-slate-300">{order.storeName}</td>}
              <td className="py-3.5 px-4">
                <div className="flex flex-wrap gap-1">
                  {order.items.slice(0, 3).map((item) => (
                    <span key={item.dishId} className="text-xs text-slate-400">{item.dishName}×{item.quantity}</span>
                  ))}
                  {order.items.length > 3 && <span className="text-xs text-slate-600">+{order.items.length - 3}</span>}
                </div>
              </td>
              <td className="py-3.5 px-4 text-right">
                <span className="text-sm font-semibold text-white">{formatPrice(order.finalAmount)}</span>
              </td>
              <td className="py-3.5 px-4 text-center">
                <span className={cn("px-2.5 py-1 rounded-lg text-[10px] font-medium", getStatusColor(order.status))}>
                  {getStatusLabel(order.status)}
                </span>
              </td>
              {!compact && <td className="py-3.5 px-4 text-right text-xs text-slate-500">{formatDate(order.createdAt)}</td>}
              {showActions && (
                <td className="py-3.5 px-4 text-center">
                  <div className="flex items-center justify-center gap-1.5">
                    {statusFlow[order.status]?.map((nextStatus) => (
                      <button
                        key={nextStatus}
                        onClick={() => onStatusChange?.(order.id, nextStatus)}
                        className={cn(
                          "px-2.5 py-1 rounded-lg text-[10px] font-medium transition-colors",
                          nextStatus === "cancelled"
                            ? "text-red-400 hover:bg-red-400/10 border border-transparent hover:border-red-400/20"
                            : "text-[#22d3ee] hover:bg-[#22d3ee]/10 border border-transparent hover:border-[#22d3ee]/20"
                        )}
                      >
                        {getStatusLabel(nextStatus)}
                      </button>
                    ))}
                  </div>
                </td>
              )}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
