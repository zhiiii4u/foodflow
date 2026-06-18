// ============================================================
// 菜品管理页 (商家端)
// ============================================================
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Plus, Edit2, Trash2, Search, ImagePlus, ToggleLeft, ToggleRight } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { getDishesApi, createDishApi, updateDishApi, deleteDishApi } from "@/lib/api";
import type { Dish } from "@/types";
import { GlassCard } from "@/components/ui/aceternity/GlassCard";
import { AnimatedModal } from "@/components/ui/aceternity/AnimatedModal";
import { SearchBar } from "@/components/shared/SearchBar";
import { TableSkeleton } from "@/components/ui/aceternity/Skeleton";
import { EmptyState } from "@/components/shared/Shared";

const CATEGORIES = ["热门推荐", "经典川菜", "招牌点心", "拉面", "沙拉", "小吃凉菜", "汤品主食", "蒸品", "甜品"];

export default function DishManagePage() {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Dish | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => { getDishesApi({ pageSize: 100 }).then((r) => { setDishes(r.data?.list || []); setLoading(false); }); }, []);

  async function toggleDish(dish: Dish) {
    const newStatus = dish.status === "on" ? "off" : "on";
    const res = await updateDishApi(dish.id, { status: newStatus } as any);
    if (res.code === 200) {
      setDishes((prev) => prev.map((d) => (d.id === dish.id ? { ...d, status: newStatus } : d)));
    }
  }

  async function deleteDish(id: string) {
    if (!confirm("确定删除该菜品？")) return;
    const res = await deleteDishApi(id);
    if (res.code === 200) {
      setDishes((prev) => prev.filter((d) => d.id !== id));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const form = formRef.current!;
    const data = new FormData(form);
    const body: any = {
      storeId: 1,
      name: data.get("name") as string,
      categoryName: data.get("category") as string,
      price: Number(data.get("price")),
      originalPrice: data.get("originalPrice") ? Number(data.get("originalPrice")) : undefined,
      description: data.get("description") as string,
      status: data.get("status") as string,
      image: editing?.image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80",
      tags: "",
    };

    try {
      if (editing) {
        const res = await updateDishApi(editing.id, body);
        if (res.code === 200) {
          setDishes((prev) => prev.map((d) => (d.id === editing.id ? { ...d, ...body } : d)));
          setModalOpen(false);
        } else setError(res.message || "更新失败");
      } else {
        const res = await createDishApi(body);
        if (res.code === 200 && res.data) {
          setDishes((prev) => [...prev, res.data!]);
          setModalOpen(false);
        } else setError(res.message || "添加失败");
      }
    } catch {
      setError("网络错误");
    } finally {
      setSaving(false);
    }
  }

  const filtered = dishes.filter((d) => d.name.includes(search));

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">菜品管理</h1>
          <p className="text-sm text-slate-400 mt-1">管理所有菜品信息，上下架操作</p>
        </div>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => { setEditing(null); setError(""); setModalOpen(true); }}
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
                    <button onClick={() => toggleDish(dish)} className="shrink-0">
                      {dish.status === "on" ? <ToggleRight className="w-5 h-5 text-emerald-400" /> : <ToggleLeft className="w-5 h-5 text-slate-600" />}
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{dish.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm font-bold text-[#22d3ee]">{formatPrice(dish.price)}</span>
                    <div className="flex gap-1">
                      <button onClick={() => { setEditing(dish); setError(""); setModalOpen(true); }} className="p-1.5 rounded-lg hover:bg-white/[0.06] text-slate-500 hover:text-white transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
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
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="p-3 rounded-xl bg-red-400/10 border border-red-400/20 text-red-400 text-sm text-center">{error}</div>}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">菜品名称</label>
              <input name="name" required className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.name || ""} placeholder="菜品名称" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">所属分类</label>
              <select name="category" className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.categoryId || ""}>
                <option value="" className="bg-[#0f172a]">选择分类</option>
                {CATEGORIES.map((c) => <option key={c} value={c} className="bg-[#0f172a]">{c}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">价格 (¥)</label>
              <input name="price" type="number" step="0.01" required className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.price || ""} placeholder="0.00" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">原价 (¥)</label>
              <input name="originalPrice" type="number" step="0.01" className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.originalPrice || ""} placeholder="可选" />
            </div>
            <div>
              <label className="text-xs font-medium text-slate-400 block mb-1.5">状态</label>
              <select name="status" className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all" defaultValue={editing?.status || "on"}>
                <option value="on" className="bg-[#0f172a]">上架</option>
                <option value="off" className="bg-[#0f172a]">下架</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-400 block mb-1.5">菜品描述</label>
            <textarea name="description" className="w-full px-3.5 py-2.5 rounded-xl border border-white/[0.08] bg-white/[0.02] text-sm text-white outline-none focus:border-[#22d3ee]/40 transition-all resize-none h-16" defaultValue={editing?.description || ""} placeholder="菜品描述" />
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl border border-white/[0.08] text-sm text-slate-400 hover:text-white transition-colors">取消</button>
            <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white text-sm font-semibold disabled:opacity-50">
              {saving ? "保存中..." : "保存"}
            </button>
          </div>
        </form>
      </AnimatedModal>
    </div>
  );
}
