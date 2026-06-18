// ============================================================
// Navbar - 顶部导航栏
// ============================================================
import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Bell, User, LogOut, Store, ShoppingCart, Menu, ChevronDown, UtensilsCrossed, Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/stores/authStore";
import { useCartStore } from "@/stores/cartStore";
import { useUIStore } from "@/stores/uiStore";
import { getOrdersApi } from "@/lib/api";

export function Navbar() {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, setShowAuthModal, switchRole, resetForm } = useAuthStore();
  const { getTotalCount, toggleCart, clearCart } = useCartStore();
  const { sidebarMobileOpen, setSidebarMobileOpen } = useUIStore();
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [hasNewNotif, setHasNewNotif] = useState(false);
  const [notifOrders, setNotifOrders] = useState<any[]>([]);
  const [notifLoading, setNotifLoading] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) { if (menuRef.current && !menuRef.current.contains(e.target as Node)) setUserMenuOpen(false); }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const cartCount = getTotalCount();

  return (
    <nav className="sticky top-0 z-40 h-16 border-b border-white/[0.04] bg-[#020617]/80 backdrop-blur-2xl">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button className="lg:hidden p-2 -ml-1 rounded-lg hover:bg-white/[0.06] text-slate-400" onClick={() => setSidebarMobileOpen(!sidebarMobileOpen)}>
            <Menu className="w-5 h-5" />
          </button>
          <Link to={user?.role === "merchant" ? "/merchant/dashboard" : "/"} className="flex items-center gap-2.5 group">
            <div className="p-1.5 rounded-lg bg-gradient-to-br from-[#22d3ee]/20 to-[#8b5cf6]/20 border border-white/[0.08] group-hover:border-white/[0.15] transition-colors">
              <UtensilsCrossed className="w-5 h-5 text-[#22d3ee]" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight hidden sm:block">
              Food<span className="text-[#22d3ee]">Flow</span>
            </span>
          </Link>
        </div>

        {/* Center - Search */}
        <div className={cn("hidden md:flex items-center flex-1 max-w-md mx-6 transition-all duration-300", searchFocused && "max-w-lg")}>
          <div className={cn(
            "relative w-full flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all duration-300",
            searchFocused ? "border-[#22d3ee]/40 bg-white/[0.04] shadow-[0_0_20px_rgba(34,211,238,0.08)]" : "border-white/[0.06] bg-white/[0.02]"
          )}>
            <Search className="w-4 h-4 text-slate-500 shrink-0" />
            <input
              type="text" placeholder="搜索美食、商家..."
              className="bg-transparent text-sm text-white placeholder-slate-500 outline-none w-full"
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1.5">
          {/* Cart */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={toggleCart}
            className="relative p-2 rounded-lg hover:bg-white/[0.06] text-slate-400 hover:text-white transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 flex items-center justify-center rounded-full bg-[#22d3ee] text-[10px] font-bold text-black"
                >
                  {cartCount > 99 ? "99+" : cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

                    {/* Notifications */}
          <div className="relative">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={async () => {
                setHasNewNotif(false);
                if (!notifOpen && isAuthenticated && notifOrders.length === 0) {
                  setNotifLoading(true);
                  try {
                    const res = await getOrdersApi({ pageSize: 5 });
                    setNotifOrders(res?.data?.list || []);
                  } catch {} finally { setNotifLoading(false); }
                }
                setNotifOpen(!notifOpen);
              }}
              className="relative p-2 rounded-lg hover:bg-white/[0.06] text-slate-400 hover:text-white transition-colors"
            >
              <Bell className="w-5 h-5" />
              {hasNewNotif && isAuthenticated && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#22d3ee]" />}
            </motion.button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  className="absolute right-0 mt-2 w-80 rounded-xl border border-white/[0.1] bg-[#0f172a]/90 backdrop-blur-2xl p-4 shadow-2xl shadow-black/40"
                >
                  <p className="text-xs font-medium text-slate-400 mb-3">订单通知</p>
                  {!isAuthenticated ? (
                    <p className="text-sm text-slate-500 text-center py-4">请登录后查看订单通知</p>
                  ) : notifLoading ? (
                    <div className="flex justify-center py-4"><div className="w-5 h-5 border-2 border-[#22d3ee]/30 border-t-[#22d3ee] rounded-full animate-spin" /></div>
                  ) : notifOrders.length === 0 ? (
                    <p className="text-sm text-slate-500 text-center py-4">暂无订单</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {notifOrders.slice(0, 5).map((o) => {
                        const statusLabels = { pending: '待支付', accepted: '已接单', delivering: '配送中', completed: '已完成', cancelled: '已取消' };
                        const shorts = { pending: '待', accepted: '接', delivering: '送', completed: '完', cancelled: '消' };
                        const isGood = o.status === 'completed';
                        const isBad = o.status === 'cancelled';
                        return (
                          <div key={o.id} className="flex gap-3 p-2.5 rounded-lg hover:bg-white/[0.04] transition-colors">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isGood ? 'bg-emerald-400/10' : isBad ? 'bg-red-400/10' : 'bg-[#22d3ee]/10'}`}>
                              <span className={`text-xs font-bold ${isGood ? 'text-emerald-400' : isBad ? 'text-red-400' : 'text-[#22d3ee]'}`}>{shorts[o.status] || '?'}</span>
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm text-white truncate">{o.storeName || '订单'}</p>
                              <p className="text-xs text-slate-500">{statusLabels[o.status] || o.status} · ¥{o.finalAmount || 0}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {/* User Menu */}
          {isAuthenticated ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#22d3ee] to-[#8b5cf6] flex items-center justify-center text-white text-sm font-semibold">
                  {user?.username?.charAt(0) || "U"}
                </div>
                <span className="text-sm text-slate-300 hidden lg:block">{user?.username}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 hidden lg:block" />
              </button>
              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    className="absolute right-0 mt-2 w-56 rounded-xl border border-white/[0.1] bg-[#0f172a]/90 backdrop-blur-2xl p-2 shadow-2xl shadow-black/40"
                  >
                    <div className="px-3 py-2 border-b border-white/[0.06] mb-1">
                      <p className="text-sm font-medium text-white">{user?.username}</p>
                      <p className="text-xs text-slate-500">{user?.role === "merchant" ? "商家账号" : "普通用户"}</p>
                    </div>
                    {/* 角色切换 */}
                    <button
                      onClick={() => {
                        logout();
                        setUserMenuOpen(false);
                        navigate("/");
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-white/[0.06] hover:text-white transition-colors"
                    >
                      <Store className="w-4 h-4" />
                      {user?.role === "merchant" ? "切换到用户端" : "切换到商家端"}
                    </button>
                    <button
                      onClick={() => { navigate(user?.role === "merchant" ? "/merchant/dashboard" : "/"); setUserMenuOpen(false); }}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:bg-white/[0.06] hover:text-white transition-colors"
                    >
                      <User className="w-4 h-4" />
                      {user?.role === "merchant" ? "管理后台" : "我的订单"}
                    </button>
                    <div className="border-t border-white/[0.06] mt-1 pt-1">
                      <button
                        onClick={() => { logout(); resetForm(); clearCart(); setNotifOrders([]); setHasNewNotif(false); setUserMenuOpen(false); navigate("/"); }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-400/10 transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        退出登录
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={() => setShowAuthModal(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#22d3ee]/20 to-[#8b5cf6]/20 border border-white/[0.1] text-sm font-medium text-white hover:border-white/[0.2] hover:from-[#22d3ee]/30 hover:to-[#8b5cf6]/30 transition-all duration-300"
            >
              登录
            </motion.button>
          )}
        </div>
      </div>
    </nav>
  );
}
