// ============================================================
// AuthModal - 登录/注册模态框 (玻璃态)
// ============================================================
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Lock, Phone, User, Sparkles, ArrowRight, Eye, EyeOff } from "lucide-react";
import { AnimatedModal } from "@/components/ui/aceternity/AnimatedModal";
import { useAuthStore } from "@/stores/authStore";
import { loginApi, registerApi } from "@/lib/api";

export function AuthModal() {
  const navigate = useNavigate();
  const { showAuthModal, setShowAuthModal, login } = useAuthStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Form state
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "login") {
        const res = await loginApi(username, password);
        if (res.code === 200) {
          login(res.data);
          setShowAuthModal(false);
          if (res.data.role === "merchant") navigate("/merchant/dashboard", { replace: true });
        }
        else setError(res.message);
      } else {
        const res = await registerApi({ username, phone, password, code, role: "customer" });
        if (res.code === 200) {
          login(res.data);
          setShowAuthModal(false);
          if (res.data.role === "merchant") navigate("/merchant/dashboard", { replace: true });
        }
        else setError(res.message);
      }
    } catch {
      setError("网络错误，请重试");
    } finally {
      setLoading(false);
    }
  }

  function close() {
    setShowAuthModal(false);
    setError("");
    setMode("login");
  }

  return (
    <AnimatedModal open={showAuthModal} onClose={close} size="md">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#22d3ee]/20 to-[#8b5cf6]/20 border border-white/[0.08] mb-4">
          <Sparkles className="w-6 h-6 text-[#22d3ee]" />
        </div>
        <h2 className="text-xl font-bold text-white">{mode === "login" ? "欢迎回来" : "创建账号"}</h2>
        <p className="text-sm text-slate-400 mt-1">
          {mode === "login" ? "登录到 FoodFlow 订餐平台" : "注册即表示同意服务条款"}
        </p>
      </div>

      {error && (
        <motion.div initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="mb-4 p-3 rounded-xl bg-red-400/10 border border-red-400/20 text-red-400 text-sm text-center">
          {error}
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-400">用户名</label>
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] focus-within:border-[#22d3ee]/40 focus-within:bg-white/[0.04] transition-all">
            <User className="w-4 h-4 text-slate-500" />
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="请输入用户名" className="bg-transparent text-sm text-white placeholder-slate-600 outline-none w-full" required />
          </div>
        </div>

        {mode === "register" && (
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">手机号</label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] focus-within:border-[#22d3ee]/40 focus-within:bg-white/[0.04] transition-all">
              <Phone className="w-4 h-4 text-slate-500" />
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="请输入手机号" className="bg-transparent text-sm text-white placeholder-slate-600 outline-none w-full" required />
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-400">密码</label>
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] focus-within:border-[#22d3ee]/40 focus-within:bg-white/[0.04] transition-all">
            <Lock className="w-4 h-4 text-slate-500" />
            <input type={showPwd ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="请输入密码" className="bg-transparent text-sm text-white placeholder-slate-600 outline-none w-full" required />
            <button type="button" onClick={() => setShowPwd(!showPwd)} className="text-slate-500 hover:text-slate-300 transition-colors">
              {showPwd ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mode === "register" && (
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-400">验证码</label>
            <div className="flex gap-2">
              <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] focus-within:border-[#22d3ee]/40 focus-within:bg-white/[0.04] transition-all">
                <Mail className="w-4 h-4 text-slate-500" />
                <input type="text" value={code} onChange={(e) => setCode(e.target.value)} placeholder="验证码（模拟：1234）" className="bg-transparent text-sm text-white placeholder-slate-600 outline-none w-full" required />
              </div>
              <button type="button" className="px-4 py-2.5 rounded-xl bg-[#22d3ee]/10 border border-[#22d3ee]/20 text-[#22d3ee] text-sm font-medium hover:bg-[#22d3ee]/20 transition-colors whitespace-nowrap">
                获取验证码
              </button>
            </div>
          </div>
        )}

        <motion.button
          whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white font-semibold shadow-lg shadow-[#8b5cf6]/20 hover:shadow-[#8b5cf6]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              {mode === "login" ? "登录" : "注册"}
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </motion.button>
      </form>

      <div className="mt-5 text-center">
        <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }} className="text-sm text-slate-400 hover:text-[#22d3ee] transition-colors">
          {mode === "login" ? "没有账号？立即注册" : "已有账号？立即登录"}
        </button>
      </div>

      {/* 模拟账号提示 */}
      <div className="mt-4 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-center">
        <p className="text-[11px] text-slate-500">
          模拟账号: <span className="text-[#22d3ee]">customer</span> / <span className="text-[#8b5cf6]">merchant</span> · 密码: 123456
        </p>
      </div>
    </AnimatedModal>
  );
}
