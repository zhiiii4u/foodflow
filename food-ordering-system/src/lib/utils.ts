import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `¥${price.toFixed(2)}`;
}

export function formatDistance(meters: number): string {
  if (meters >= 1000) return `${(meters / 1000).toFixed(1)}km`;
  return `${meters}m`;
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("zh-CN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function getStatusLabel(status: string): string {
  const map: Record<string, string> = {
    pending: "待支付",
    accepted: "已接单",
    delivering: "配送中",
    completed: "已完成",
    cancelled: "已取消",
    unpaid: "未支付",
    paid: "已支付",
    refunded: "已退款",
    open: "营业中",
    closed: "已关店",
    busy: "繁忙",
    available: "空闲",
    offline: "离线",
  };
  return map[status] || status;
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    pending: "text-amber-400 bg-amber-400/10",
    accepted: "text-cyan-400 bg-cyan-400/10",
    delivering: "text-blue-400 bg-blue-400/10",
    completed: "text-emerald-400 bg-emerald-400/10",
    cancelled: "text-slate-500 bg-slate-500/10",
    open: "text-emerald-400 bg-emerald-400/10",
    closed: "text-red-400 bg-red-400/10",
    busy: "text-amber-400 bg-amber-400/10",
    available: "text-emerald-400 bg-emerald-400/10",
  };
  return map[status] || "text-slate-400 bg-slate-400/10";
}

// 模拟延迟
export function mockDelay(ms = 600): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 模拟分页
export function mockPaginate<T>(data: T[], page: number, pageSize: number) {
  const start = (page - 1) * pageSize;
  const list = data.slice(start, start + pageSize);
  return { list, pagination: { page, pageSize, total: data.length } };
}
