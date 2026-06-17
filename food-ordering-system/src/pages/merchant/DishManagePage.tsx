// ============================================================
// 菜品管理页 (商家端)
// ============================================================
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2, Search, ImagePlus, ToggleLeft, ToggleRight } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { getDishesApi } from "@/lib/api";
import type { Dish } from "@/types";
import { GlassCard } from "@/components/ui/aceternity/GlassCard";
import { AnimatedModal } from "@/components/ui/aceternity/AnimatedModal";
import { SearchBar } from "@/components/shared/SearchBar";
import { TableSkeleton } from "@/components/ui/aceternity/Skeleton";
import { EmptyState } from "@/components/shared/Shared";

export default function DishManagePage() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Dish | null>(null);

  useEffect(() => { getDishesApi({ pageSize: 100 }).then((r) => { setDishes(r.data?.list || []); setLoading(false); }); }, []);

  function toggleDish(id: string) {
    setDishes((prev) => prev.map((d) => (d.id === id ? { ...d, status: d.status === "on" ? "off" as const : "on" as const } : d)));
  }

  function deleteDish(id: string) {
    if (confirm("确定删除该菜品？")) setDishes((prev) => prev.filter((d) => d.id !== id));
  }

  const filtered = dishes.filter((d) => d.name.includes(search));

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">菜品管理</h1>
          <p className="text-sm text-slate-400 mt-1">管理所有菜品信息，上下架操作</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => { setEditing(null); setModalOpen(true); }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white text-sm font-semibold shadow-lg shadow-[#8b5cf6]/20">
          <Plus className="w-4 h-4" />添加菜品
        </motion.button>
      </div>

      <div className="mb-5"><SearchBar value={search} onChange={setSearch} placeholder="搜索菜品名称..." /></div>

      {loading ? <TableSkeleton rows={5} /> : filtered.length === 0 ? (
        <EmptyState icon={<Search className="w-8 h-8" />} title="没有找到菜品" description="试试其他关键词或添加新菜品" />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((dish, idx) => (
            <motion.div key={dish.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }}>
              <GlassCard padding="sm" className="flex gap-3">
                <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-white/[0.04]">
                  <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <h4 className="text-sm font-semibold text-white truncate">{dish.name}</h4>
                    <button onClick={() => toggleDish(dish.id)} className="shrink-0">
                      {dish.status === "on" ? <ToggleRight className="w-5 h-5 text-emerald-400" /> : <ToggleLeft className="w-5 h-5 text-slate-600" />}
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{dish.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-bold text-[#22d3ee]">{formatPrice(dish.price)}</span>
                    <div className="flex gap-1">
                      <button onClick={() => { setEditing(dish); setModalOpen(true); }} className="p-1.5 rounded-lg hover:bg-white/[0.06] text-slate-500 hover:text-white transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                      <button onClick={() => deleteDish(dish.id)} className="p-1.5 rounded-lg hover:bg-red-400/10 text-slate-500 hover:text-red-400 transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      )}

      {/* Dish Form Modal */}
      <AnimatedModal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "编辑菜品" : "添加菜品"} size="lg">
        <form className="space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1.5">菜品图片</label>
            <div className="flex items-center gap-3 p-4 rounded-xl border-2 border-dashed border-white/[0.08] bg-white/[0.01] hover:border-[#22d3ee]/30 transition-colors cursor-pointer text-center">
              <ImagePlus className="w-6 h-6 text-slate-500" />
              <span className="text-xs text-slate-500">点击上传图片（模拟）</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">菜品名称</label>
              <input className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.name || ""} placeholder="菜品名称" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">所属分类</label>
              <select className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all">
                <option value="" className="bg-[#0f172a]">选择分类</option>
                {["热门推荐", "经典川菜", "招牌点心", "拉面", "沙拉"].map((c) => <option key={c} value={c} className="bg-[#0f172a]">{c}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">价格 (¥)</label>
              <input type="number" step="0.01" className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.price || ""} placeholder="0.00" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">原价 (¥)</label>
              <input type="number" step="0.01" className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.originalPrice || ""} placeholder="可选" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">状态</label>
              <select className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all">
                <option value="on" className="bg-[#0f172a]">上架</option>
                <option value="off" className="bg-[#0f172a]">下架</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1.5">菜品描述</label>
            <textarea className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all resize-none h-16" defaultValue={editing?.description || ""} placeholder="菜品描述" />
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
