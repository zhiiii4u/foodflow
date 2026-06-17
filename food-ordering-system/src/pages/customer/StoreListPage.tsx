// ============================================================
// 商家列表页
// ============================================================
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, TrendingUp, MapPin, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { getStoresApi } from "@/lib/api";
import type { Store } from "@/types";
import { StoreCard } from "@/components/cards/StoreCard";
import { SearchBar } from "@/components/shared/SearchBar";
import { Pagination } from "@/components/shared/Shared";
import { CardSkeleton } from "@/components/ui/aceternity/Skeleton";

const sorts = [
  { key: "rating", label: "评分最高", icon: Star },
  { key: "distance", label: "距离最近", icon: MapPin },
  { key: "sales", label: "人气最旺", icon: TrendingUp },
];

export default function StoreListPage() {
  const [searchParams] = useSearchParams();
  const [stores, setStores] = useState<Store[]>([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState("rating");
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const res = await getStoresApi({ page, pageSize: 9, keyword, sort });
      setStores(res.data?.list || []);
      setTotalPages(Math.ceil((res.data?.pagination?.total || 0) / 9));
      setLoading(false);
    }
    load();
  }, [page, keyword, sort]);

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">商家列表</h1>
        <p className="text-sm text-slate-400 mt-1">发现你身边的美食商家</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <SearchBar value={keyword} onChange={setKeyword} placeholder="搜索商家名称..." />
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-500" />
          {sorts.map((s) => (
            <button
              key={s.key}
              onClick={() => { setSort(s.key); setPage(1); }}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium transition-all",
                sort === s.key
                  ? "bg-[#22d3ee]/10 text-[#22d3ee] border border-[#22d3ee]/30"
                  : "text-slate-400 hover:text-white border border-white/[0.04] hover:border-white/[0.1]"
              )}
            >
              <s.icon className="w-3.5 h-3.5" />{s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
          : stores.map((store, idx) => (
              <motion.div key={store.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.04 }}>
                <StoreCard store={store} />
              </motion.div>
            ))
        }
      </div>

      {!loading && stores.length === 0 && (
        <div className="flex flex-col items-center py-20 text-slate-500">
          <p className="text-lg">没有找到相关商家</p>
          <p className="text-sm mt-1">试试其他关键词</p>
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
