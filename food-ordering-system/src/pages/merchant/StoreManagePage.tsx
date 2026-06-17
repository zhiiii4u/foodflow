// ============================================================
// 门店管理页 (商家端)
// ============================================================
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Power, PowerOff, MapPin, Phone, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { getStoresApi } from "@/lib/api";
import type { Store } from "@/types";
import { GlassCard } from "@/components/ui/aceternity/GlassCard";
import { AnimatedModal } from "@/components/ui/aceternity/AnimatedModal";
import { TableSkeleton } from "@/components/ui/aceternity/Skeleton";

export default function StoreManagePage() {
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Store | null>(null);

  useEffect(() => { getStoresApi({ pageSize: 50 }).then((r) => { setStores(r.data?.list || []); setLoading(false); }); }, []);

  function toggleStatus(id: string) {
    setStores((prev) => prev.map((s) => (s.id === id ? { ...s, status: s.status === "open" ? "closed" : "open" as const } : s)));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">门店管理</h1>
          <p className="text-sm text-slate-400 mt-1">管理你的所有门店信息</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => { setEditing(null); setModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white text-sm font-semibold shadow-lg shadow-[#8b5cf6]/20">
          <Plus className="w-4 h-4" />添加门店
        </motion.button>
      </div>

      {loading ? <TableSkeleton rows={3} /> : (
        <div className="space-y-4">
          {stores.map((store) => (
            <GlassCard key={store.id} padding="md" className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-full sm:w-24 h-20 rounded-xl overflow-hidden shrink-0 bg-white/[0.04]">
                <img src={store.coverImage} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-base font-semibold text-white">{store.name}</h3>
                  <span className={cn("px-2 py-0.5 rounded-lg text-[10px] font-medium", store.status === "open" ? "bg-emerald-400/10 text-emerald-400" : "bg-slate-500/10 text-slate-400")}>
                    {store.status === "open" ? "营业中" : "已关店"}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{store.address}</span>
                  <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{store.phone}</span>
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400 fill-amber-400" />{store.rating}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => toggleStatus(store.id)}
                  className={cn("p-2 rounded-lg transition-colors", store.status === "open" ? "text-emerald-400 hover:bg-emerald-400/10" : "text-slate-500 hover:bg-white/[0.06]")}>
                  {store.status === "open" ? <Power className="w-4 h-4" /> : <PowerOff className="w-4 h-4" />}
                </button>
                <button onClick={() => { setEditing(store); setModalOpen(true); }} className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Store Form Modal */}
      <AnimatedModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "编辑门店" : "添加门店"} size="lg">
        <form className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1.5">门店名称</label>
            <input className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.name || ""} placeholder="输入门店名称" />
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1.5">门店地址</label>
            <input className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.address || ""} placeholder="输入门店地址" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">联系电话</label>
              <input className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.phone || ""} placeholder="联系电话" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">起送价 (¥)</label>
              <input type="number" className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.minOrder || 20} />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1.5">门店描述</label>
            <textarea className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all resize-none h-20" defaultValue={editing?.description || ""} placeholder="输入门店描述" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-white/[0.08] text-sm text-slate-400 hover:text-white transition-colors">取消</button>
            <button type="submit" className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white text-sm font-semibold">保存</button>
          </div>
        </form>
      </AnimatedModal>
    </div>
  );
}
