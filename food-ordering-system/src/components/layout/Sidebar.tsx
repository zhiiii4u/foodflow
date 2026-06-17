// ============================================================
// Sidebar - 侧边栏 (Aceternity 风格, 商家端)
// ============================================================
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, Store, UtensilsCrossed, ClipboardList, Truck, BarChart3,
  ChevronLeft, X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/uiStore";

const merchantLinks = [
  { to: "/merchant/dashboard", icon: LayoutDashboard, label: "数据概览" },
  { to: "/merchant/stores", icon: Store, label: "门店管理" },
  { to: "/merchant/dishes", icon: UtensilsCrossed, label: "菜品管理" },
  { to: "/merchant/orders", icon: ClipboardList, label: "订单管理" },
  { to: "/merchant/delivery", icon: Truck, label: "配送管理" },
  { to: "/merchant/analytics", icon: BarChart3, label: "数据分析" },
];

export function Sidebar() {
  const location = useLocation();
  const { sidebarCollapsed, toggleSidebar, sidebarMobileOpen, setSidebarMobileOpen } = useUIStore();

  const isMerchantRoute = location.pathname.startsWith("/merchant");
  if (!isMerchantRoute) return null;

  const sidebarContent = (
    <aside className={cn(
      "fixed left-0 top-16 bottom-0 z-30 flex flex-col border-r border-white/[0.04] bg-[#020617]/90 backdrop-blur-2xl transition-all duration-300",
      sidebarCollapsed ? "w-[72px]" : "w-64"
    )}>
      {/* Collapse Button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full border border-white/[0.08] bg-[#0f172a] flex items-center justify-center text-slate-500 hover:text-white transition-colors shadow-lg"
      >
        <ChevronLeft className={cn("w-3.5 h-3.5 transition-transform duration-300", sidebarCollapsed && "rotate-180")} />
      </button>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <p className={cn("px-3 mb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-widest transition-opacity", sidebarCollapsed && "opacity-0")}>
          管理菜单
        </p>
        {merchantLinks.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative group",
                isActive
                  ? "text-white bg-gradient-to-r from-[#22d3ee]/10 to-[#8b5cf6]/10 border border-white/[0.08] shadow-[0_0_20px_rgba(34,211,238,0.05)]"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
              )}
            >
              <link.icon className={cn("w-5 h-5 shrink-0", isActive && "text-[#22d3ee]")} />
              <span className={cn("transition-opacity truncate", sidebarCollapsed && "opacity-0 w-0")}>{link.label}</span>
              {isActive && !sidebarCollapsed && (
                <motion.div layoutId="sidebar-active" className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 rounded-full bg-[#22d3ee]" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className={cn("p-4 border-t border-white/[0.04]", sidebarCollapsed && "px-2")}>
        <div className={cn("flex items-center gap-3 px-3 py-3 rounded-xl bg-white/[0.02] border border-white/[0.04]", sidebarCollapsed && "justify-center p-2")}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#22d3ee]/30 to-[#8b5cf6]/30 flex items-center justify-center shrink-0">
            <Store className="w-4 h-4 text-[#22d3ee]" />
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="text-xs text-white font-medium truncate">商家后台</p>
              <p className="text-[10px] text-slate-500">v1.0 · 专业版</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">{sidebarContent}</div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setSidebarMobileOpen(false)}
            />
            <motion.div
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 w-72 lg:hidden"
            >
              <div className="relative h-full bg-[#020617] border-r border-white/[0.06]">
                <button onClick={() => setSidebarMobileOpen(false)} className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-white/[0.06] text-slate-400">
                  <X className="w-5 h-5" />
                </button>
                <div className="h-full overflow-y-auto pt-16">{sidebarContent}</div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
