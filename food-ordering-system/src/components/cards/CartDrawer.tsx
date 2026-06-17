// ============================================================
// CartDrawer - 购物车侧边抽屉
// ============================================================
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCartStore } from "@/stores/cartStore";
import { useAuthStore } from "@/stores/authStore";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const navigate = useNavigate();
  const { items, isOpen, setCartOpen, removeItem, updateQuantity, getTotalAmount, clearCart } = useCartStore();
  const { isAuthenticated, setShowAuthModal } = useAuthStore();

  const totalAmount = getTotalAmount();
  const deliveryFee = totalAmount > 0 ? 5 : 0;
  const discount = totalAmount > 50 ? 8 : 0;

  function handleCheckout() {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    setCartOpen(false);
    navigate("/checkout");
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          />
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md glass border-l border-white/[0.06] bg-[#020617]/95 backdrop-blur-2xl shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#22d3ee]" />
                <h2 className="text-lg font-semibold text-white">购物车</h2>
                <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-xs text-slate-400">{items.length}件</span>
              </div>
              <button onClick={() => setCartOpen(false)} className="p-1.5 rounded-lg hover:bg-white/[0.06] text-slate-400 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-3" style={{ maxHeight: "calc(100vh - 240px)" }}>
              <AnimatePresence>
                {items.length === 0 ? (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-center mb-4">
                      <ShoppingBag className="w-7 h-7 text-slate-600" />
                    </div>
                    <p className="text-slate-400 font-medium">购物车是空的</p>
                    <p className="text-xs text-slate-600 mt-1">快去逛逛吧~</p>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.dish.id}
                      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20, height: 0 }}
                      className="flex gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] group hover:border-white/[0.08] transition-all"
                    >
                      <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 bg-white/[0.04]">
                        <img src={item.dish.image} alt={item.dish.name} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{item.dish.name}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{item.dish.description?.slice(0, 16)}...</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm font-semibold text-[#22d3ee]">{formatPrice(item.dish.price * item.quantity)}</span>
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => updateQuantity(item.dish.id, item.quantity - 1)} className="p-1 rounded-md hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors">
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-sm text-white">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.dish.id, item.quantity + 1)} className="p-1 rounded-md hover:bg-white/[0.08] text-slate-400 hover:text-white transition-colors">
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => removeItem(item.dish.id)} className="p-1 rounded-md hover:bg-red-400/10 text-slate-500 hover:text-red-400 transition-colors ml-1">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-white/[0.06] bg-[#020617]/90 backdrop-blur-xl">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>商品合计</span><span>{formatPrice(totalAmount)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-slate-400">
                    <span>配送费</span><span>{formatPrice(deliveryFee)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-emerald-400">
                      <span>满减优惠</span><span>-{formatPrice(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between pt-2 border-t border-white/[0.06]">
                    <span className="text-sm text-slate-300">合计</span>
                    <span className="text-lg font-bold text-white">{formatPrice(totalAmount + deliveryFee - discount)}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={clearCart} className="px-4 py-3 rounded-xl border border-white/[0.08] text-sm font-medium text-slate-400 hover:text-white hover:bg-white/[0.04] transition-colors">
                    清空
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    onClick={handleCheckout}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white font-semibold shadow-lg shadow-[#8b5cf6]/20"
                  >
                    去结算
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
