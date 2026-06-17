// ============================================================
// 首页 - 用户端主页 (Glassmorphism + Neubrutalism 融合)
// ============================================================
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search, Sparkles, ArrowRight, Star, Clock, MapPin, TrendingUp,
  Flame
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getStoresApi, getDishesApi } from "@/lib/api";
import type { Store, Dish } from "@/types";
import { GlassCard } from "@/components/ui/aceternity/GlassCard";
import { GlareCard } from "@/components/ui/aceternity/GlareCard";
import { AuroraBackground } from "@/components/ui/aceternity/Backgrounds";
import { FoodCard } from "@/components/cards/FoodCard";
import { StoreCard } from "@/components/cards/StoreCard";
import { CardSkeleton } from "@/components/ui/aceternity/Skeleton";

export default function HomePage() {
  const navigate = useNavigate();
  const [stores, setStores] = useState<Store[]>([]);
  const [popularDishes, setPopularDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchVal, setSearchVal] = useState("");

  useEffect(() => {
    async function load() {
      const [storesRes, dishesRes] = await Promise.all([
        getStoresApi({ pageSize: 6, sort: "rating" }),
        getDishesApi({ pageSize: 8 }),
      ]);
      setStores(storesRes.data?.list || []);
      setPopularDishes((dishesRes.data?.list || []).filter((d) => d.isPopular).slice(0, 8));
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="-mt-8 -mx-4 lg:-mx-6">
      {/* Hero Section */}
      <AuroraBackground className="relative overflow-hidden px-4 lg:px-6 pb-20 pt-16 lg:pt-24">
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] mb-6">
              <Sparkles className="w-3.5 h-3.5 text-[#22d3ee]" />
              <span className="text-xs text-slate-400">AI 智能推荐 · 找到你的味蕾</span>
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              发现城市<span className="text-gradient">美味</span><br />一键直达餐桌
            </h1>
            <p className="mt-4 text-lg text-slate-400 max-w-xl mx-auto">
              汇聚全城优质商家，智能推荐、极速配送，让每一餐都值得期待
            </p>
          </motion.div>

          {/* Hero Search */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }} className="mt-8 max-w-lg mx-auto">
            <div className="flex items-center gap-3 p-2.5 rounded-2xl glass border border-white/[0.08] bg-white/[0.02] focus-within:border-[#22d3ee]/40 focus-within:shadow-[0_0_30px_rgba(34,211,238,0.1)] transition-all">
              <Search className="w-5 h-5 text-slate-500 ml-2" />
              <input
                type="text" placeholder="搜索美食、商家..." value={searchVal} onChange={(e) => setSearchVal(e.target.value)}
                className="flex-1 bg-transparent text-white placeholder-slate-500 outline-none text-sm"
                onKeyDown={(e) => { if (e.key === "Enter" && searchVal) navigate(`/stores?keyword=${searchVal}`); }}
              />
              <motion.button
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => searchVal && navigate(`/stores?keyword=${searchVal}`)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#22d3ee] to-[#8b5cf6] text-white font-semibold text-sm shadow-lg shadow-[#8b5cf6]/20"
              >
                搜索
              </motion.button>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="flex justify-center gap-8 lg:gap-12 mt-12">
            {[{ value: "500+", label: "优质商家" }, { value: "99%", label: "好评率" }, { value: "30min", label: "平均送达" }].map((s) => (
              <div key={s.label} className="text-center"><p className="text-2xl font-bold text-white">{s.value}</p><p className="text-xs text-slate-500 mt-1">{s.label}</p></div>
            ))}
          </motion.div>
        </div>
      </AuroraBackground>

      <div className="px-4 lg:px-6 mt-6 relative z-10">
        {/* Featured Stores */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">推荐商家</h2>
              <p className="text-xs text-slate-500 mt-1">根据你的口味智能推荐</p>
            </div>
            <Link to="/stores" className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#22d3ee]/10 border border-[#22d3ee]/20 text-sm font-medium text-[#22d3ee] hover:bg-[#22d3ee]/20 hover:border-[#22d3ee]/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 group">
              查看全部 <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {loading ? Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />) :
              stores.slice(0, 6).map((store) => <StoreCard key={store.id} store={store} />)
            }
          </div>
        </section>

        {/* Popular Dishes - 3D Glare Cards */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-white">热门菜品</h2>
              <p className="text-xs text-slate-500 mt-1">大家都在点的爆款</p>
            </div>
            <div className="flex items-center gap-1 text-[#22d3ee]"><Flame className="w-4 h-4" /><span className="text-sm font-medium">人气榜</span></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {loading ? Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />) :
              popularDishes.map((dish) => {
                const store = stores.find((s) => s.id === dish.storeId);
                return <FoodCard key={dish.id} dish={dish} storeId={dish.storeId} storeName={store?.name || ""} />;
              })
            }
          </div>
        </section>

        {/* Bento Grid Feature */}
        <section className="mb-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <GlareCard className="lg:col-span-2 p-6 flex flex-col justify-between min-h-[200px]">
              <div>
                <div className="p-2 w-fit rounded-xl bg-[#22d3ee]/10 mb-4"><TrendingUp className="w-5 h-5 text-[#22d3ee]" /></div>
                <h3 className="text-lg font-bold text-white">实时热销榜</h3>
                <p className="text-sm text-slate-400 mt-1">基于AI算法的智能推荐，发现更多美味</p>
              </div>
              <div className="flex gap-2 mt-4">
                {popularDishes.slice(0, 3).map((d) => (
                  <div key={d.id} className="flex-1 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                    <p className="text-xs text-white font-medium truncate">{d.name}</p>
                    <p className="text-[10px] text-slate-500 mt-1">月售{d.sales}</p>
                  </div>
                ))}
              </div>
            </GlareCard>
            <GlareCard className="p-6 flex flex-col justify-between min-h-[200px]">
              <div>
                <div className="p-2 w-fit rounded-xl bg-[#8b5cf6]/10 mb-4"><Clock className="w-5 h-5 text-[#8b5cf6]" /></div>
                <h3 className="text-lg font-bold text-white">极速配送</h3>
                <p className="text-sm text-slate-400 mt-1">平均30分钟送达</p>
              </div>
              <div className="mt-4 px-4 py-3 rounded-xl bg-gradient-to-r from-[#22d3ee]/10 to-[#8b5cf6]/10 border border-white/[0.06]">
                <p className="text-2xl font-bold text-white">30<span className="text-sm font-normal text-slate-400">min</span></p>
                <p className="text-[10px] text-slate-500">平均配送时间</p>
              </div>
            </GlareCard>
            <GlareCard className="p-6 flex flex-col justify-between min-h-[200px]">
              <div>
                <div className="p-2 w-fit rounded-xl bg-amber-400/10 mb-4"><Star className="w-5 h-5 text-amber-400 fill-amber-400" /></div>
                <h3 className="text-lg font-bold text-white">品质保证</h3>
                <p className="text-sm text-slate-400 mt-1">严选优质商家</p>
              </div>
              <div className="flex items-end gap-1 mt-4">
                <span className="text-3xl font-bold text-white">4.8</span>
                <span className="text-sm text-slate-400 mb-1">/5.0</span>
              </div>
              <p className="text-[10px] text-slate-500">平台商家平均评分</p>
            </GlareCard>
          </div>
        </section>
      </div>
    </div>
  );
}
