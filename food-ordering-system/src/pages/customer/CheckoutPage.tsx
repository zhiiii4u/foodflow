// ============================================================
// 结算/下单页面
// ============================================================
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Phone, CreditCard, CheckCircle2, Loader2 } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useCartStore } from "@/stores/cartStore";
import { createOrderApi, payOrderApi } from "@/lib/api";
import { formatPrice } from "@/lib/utils";
import { GlassCard } from "@/components/ui/aceternity/GlassCard";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, getTotalAmount, clearCart, getStoreId } = useCartStore();
  const [address, setAddress] = useState("成都市高新区天府大道999号");
  const [phone, setPhone] = useState("13800001111");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const { isAuthenticated, setShowAuthModal } = useAuthStore();
  const [paymentStep, setPaymentStep] = useState<"checkout" | "success">("checkout");

  const totalAmount = getTotalAmount();
  const deliveryFee = 5;
  const discount = totalAmount > 50 ? 8 : 0;
  const finalAmount = totalAmount + deliveryFee - discount;

  // 未登录提示
  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-slate-400 text-lg mb-2">请先登录后再下单</p>
        <p className="text-slate-500 text-sm mb-6">登录后可享受订单追踪和积分服务</p>
        <button onClick={() => setShowAuthModal(true)} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white font-semibold shadow-lg shadow-[#8b5cf6]/20 hover:shadow-[#8b5cf6]/30 transition-all">立即登录</button>
      </div>
    );
  }

  if (items.length === 0 && paymentStep === "checkout") {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-slate-400 text-lg">购物车中没有商品</p>
        <button onClick={() => navigate("/")} className="mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee]/20 to-[#8b5cf6]/20 border border-white/[0.08] text-white text-sm font-medium hover:border-white/[0.15] transition-all">去逛逛</button>
      </div>
    );
  }

  async function handleSubmitOrder() {
    const storeId = getStoreId();
    if (!storeId) { setErrorMsg("购物车异常，请刷新重试"); return; }
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await createOrderApi({ storeId, items, deliveryAddress: address, contactPhone: phone, note });
      if (res.code === 200 && res.data) {
        await payOrderApi(res.data.id);
        clearCart();
        setPaymentStep("success");
      } else {
        setErrorMsg(res.message || "下单失败，请重试");
      }
    } catch {
      setErrorMsg("网络错误，请检查网络后重试");
    } finally {
      setLoading(false);
    }
  }

  // Success State
  if (paymentStep === "success") {
    return (
      <div className="max-w-md mx-auto py-12 text-center">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 15 }}>
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-400/10 border border-emerald-400/30 flex items-center justify-center mb-6">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h2 className="text-2xl font-bold text-white">支付成功！</h2>
          <p className="text-slate-400 mt-2">商家已收到您的订单，请耐心等待配送</p>
          <div className="flex gap-3 justify-center mt-8">
            <button onClick={() => navigate("/my-orders")} className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white font-semibold shadow-lg shadow-[#8b5cf6]/20">查看订单</button>
            <button onClick={() => navigate("/")} className="px-6 py-3 rounded-xl border border-white/[0.08] text-slate-300 font-medium hover:bg-white/[0.04] transition-colors">返回首页</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />返回
      </button>

      <h1 className="text-2xl font-bold text-white mb-6">确认订单</h1>

      {/* Delivery Info */}
      <GlassCard className="mb-4 space-y-4">
        <h3 className="text-sm font-semibold text-white mb-3">配送信息</h3>
        <div className="flex items-start gap-3">
          <MapPin className="w-4 h-4 text-[#22d3ee] mt-0.5 shrink-0" />
          <div className="flex-1">
            <input value={address} onChange={(e) => setAddress(e.target.value)} className="w-full bg-transparent text-sm text-white outline-none border-b border-transparent hover:border-white/[0.1] focus:border-[#22d3ee]/40 pb-1 transition-colors" />
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="w-4 h-4 text-[#22d3ee] mt-0.5 shrink-0" />
          <input value={phone} onChange={(e) => setPhone(e.target.value)} className="flex-1 bg-transparent text-sm text-white outline-none border-b border-transparent hover:border-white/[0.1] focus:border-[#22d3ee]/40 pb-1 transition-colors" />
        </div>
        <div>
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="备注（可选）" className="w-full bg-transparent text-sm text-slate-400 placeholder-slate-600 outline-none border-b border-transparent hover:border-white/[0.1] focus:border-[#22d3ee]/40 pb-1 transition-colors" />
        </div>
      </GlassCard>

      {/* Order Items */}
      <GlassCard className="mb-4">
        <h3 className="text-sm font-semibold text-white mb-3">商品清单</h3>
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.dish.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/[0.04] shrink-0">
                  <img src={item.dish.image} alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-sm text-white">{item.dish.name}</p>
                  <p className="text-xs text-slate-500">×{item.quantity}</p>
                </div>
              </div>
              <span className="text-sm text-white font-medium">{formatPrice(item.dish.price * item.quantity)}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Price Summary */}
      <GlassCard className="mb-6 space-y-2">
        <div className="flex justify-between text-sm text-slate-400"><span>商品合计</span><span>{formatPrice(totalAmount)}</span></div>
        <div className="flex justify-between text-sm text-slate-400"><span>配送费</span><span>{formatPrice(deliveryFee)}</span></div>
        {discount > 0 && <div className="flex justify-between text-sm text-emerald-400"><span>满减优惠</span><span>-{formatPrice(discount)}</span></div>}
        <div className="flex justify-between pt-3 border-t border-white/[0.06]"><span className="text-base text-white">应付金额</span><span className="text-xl font-bold text-white">{formatPrice(finalAmount)}</span></div>
      </GlassCard>

      {/* Error message */}
      {errorMsg && (
        <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mb-4 p-3.5 rounded-xl bg-red-400/10 border border-red-400/20 text-red-400 text-sm text-center">
          {errorMsg}
        </motion.div>
      )}

      {/* Pay Button */}
      <motion.button
        whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
        onClick={handleSubmitOrder} disabled={loading}
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white font-semibold text-lg shadow-lg shadow-[#8b5cf6]/20 disabled:opacity-50 transition-all"
      >
        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><CreditCard className="w-5 h-5" />确认支付 {formatPrice(finalAmount)}</>}
      </motion.button>
    </div>
  );
}
