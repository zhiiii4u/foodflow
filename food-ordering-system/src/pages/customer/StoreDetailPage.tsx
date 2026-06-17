// ============================================================
// 商家详情页
// ============================================================
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Clock, MapPin, ShoppingBag, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { getStoreDetailApi, getDishesApi } from "@/lib/api";
import type { Store, Dish, DishCategory } from "@/types";
import { FoodCard } from "@/components/cards/FoodCard";
import { CardSkeleton } from "@/components/ui/aceternity/Skeleton";
import { useCartStore } from "@/stores/cartStore";

export default function StoreDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTotalCount, isOpen, setCartOpen } = useCartStore();
  const [store, setStore] = useState<Store | null>(null);
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [activeCategory, setActiveCategory] = useState("全部");
  const [loading, setLoading] = useState(true);
  const [searchVal, setSearchVal] = useState("");

  useEffect(() => {
    async function load() {
      if (!id) return;
      setLoading(true);
      const [storeRes, dishesRes] = await Promise.all([getStoreDetailApi(id), getDishesApi({ storeId: id, pageSize: 100 })]);
      setStore(storeRes.data);
      setDishes(dishesRes.data?.list || []);
      setLoading(false);
    }
    load();
  }, [id]);

  const rawCategories: string[] = typeof store?.categories === 'string' ? store.categories.split(',').map(c => c.trim()).filter(Boolean) : (Array.isArray(store?.categories) ? store.categories : []);
  const categories: DishCategory[] = rawCategories.map((c, i) => ({ id: c, name: c, storeId: store?.id || '', sort: i }));
  const filteredDishes = dishes.filter((d) => {
    if (activeCategory !== "全部" && d.categoryId !== activeCategory) return false;
    if (searchVal && !d.name.includes(searchVal)) return false;
    return true;
  });

  if (loading) return (
    <div className="space-y-6">
      <CardSkeleton />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">{Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)}</div>
    </div>
  );

  if (!store) return <div className="flex items-center justify-center py-20 text-slate-500">门店不存在</div>;

  return (
    <div>
      {/* Back + Cover */}
      <div className="relative -mt-8 -mx-4 lg:-mx-6 mb-6">
        <div className="relative h-48 lg:h-64 overflow-hidden">
          <img src={store.coverImage} alt={store.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
        </div>
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 p-2 rounded-xl bg-black/40 backdrop-blur-sm border border-white/[0.1] text-white hover:bg-black/60 transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div className="absolute bottom-0 left-0 right-0 px-4 lg:px-6 pb-4">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-white">{store.name}</h1>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" /><span className="text-sm text-amber-400 font-medium">{store.rating}</span></div>
                <span className="text-sm text-slate-400"><Clock className="w-3.5 h-3.5 inline mr-1" />{store.deliveryTime}</span>
                <span className="text-sm text-slate-400"><MapPin className="w-3.5 h-3.5 inline mr-1" />{store.address?.slice(0, 8)}...</span>
              </div>
            </div>
            <span className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-semibold backdrop-blur-sm",
              store.status === "open" ? "bg-emerald-400/20 text-emerald-400 border border-emerald-400/30" : "bg-slate-500/20 text-slate-400 border border-slate-500/30"
            )}>{store.status === "open" ? "营业中" : "已关店"}</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-5">
        <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] focus-within:border-[#22d3ee]/40 transition-all max-w-sm">
          <Search className="w-4 h-4 text-slate-500" />
          <input type="text" placeholder="搜索菜品..." value={searchVal} onChange={(e) => setSearchVal(e.target.value)} className="bg-transparent text-sm text-white placeholder-slate-600 outline-none w-full" />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
        <button
          onClick={() => setActiveCategory("全部")}
          className={cn("px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all", activeCategory === "全部" ? "bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30" : "text-slate-400 hover:text-white border border-white/[0.04] hover:border-white/[0.1]")}
        >全部</button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setActiveCategory(c.name)}
            className={cn("px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all", activeCategory === c.name ? "bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30" : "text-slate-400 hover:text-white border border-white/[0.04] hover:border-white/[0.1]")}
          >{c.name}</button>
        ))}
      </div>

      {/* Dishes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredDishes.map((dish, idx) => (
          <motion.div key={dish.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.04 }}>
            <FoodCard dish={dish} storeId={store.id} storeName={store.name} />
          </motion.div>
        ))}
      </div>

      {filteredDishes.length === 0 && (
        <div className="flex flex-col items-center py-16 text-slate-500">
          <p>该分类暂无菜品</p>
        </div>
      )}
    </div>
  );
}
