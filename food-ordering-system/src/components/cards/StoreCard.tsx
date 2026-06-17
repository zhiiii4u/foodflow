// ============================================================
// StoreCard - 商家卡片
// ============================================================
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Clock, MapPin, ArrowRight } from "lucide-react";
import { cn, formatDistance } from "@/lib/utils";
import type { Store } from "@/types";

interface StoreCardProps {
  store: Store;
  className?: string;
}

/** 将 tags 字段标准化为数组（后端返回逗号分隔字符串） */
function normalizeTags(tags: unknown): string[] {
  if (!tags) return [];
  if (Array.isArray(tags)) return tags;
  return String(tags).split(",").map((t: string) => t.trim()).filter(Boolean);
}

export function StoreCard({ store, className }: StoreCardProps) {
  const navigate = useNavigate();
  const tagList = normalizeTags(store.tags);

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onClick={() => navigate(`/store/${store.id}`)}
      className={cn(
        "glass rounded-2xl border border-white/[0.06] overflow-hidden cursor-pointer group transition-all duration-300 hover:border-white/[0.12] hover:shadow-[0_0_30px_rgba(139,92,246,0.05)]",
        className
      )}
    >
      <div className="relative h-40 overflow-hidden">
        <img src={store.coverImage} alt={store.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent" />
        <div className="absolute top-3 right-3">
          <span className={cn(
            "px-2.5 py-1 rounded-lg text-[10px] font-semibold backdrop-blur-sm",
            store.status === "open" ? "bg-emerald-400/20 border border-emerald-400/30 text-emerald-400" :
            store.status === "busy" ? "bg-amber-400/20 border border-amber-400/30 text-amber-400" :
            "bg-slate-500/20 border border-slate-500/30 text-slate-400"
          )}>
            {store.status === "open" ? "营业中" : store.status === "busy" ? "繁忙" : "已关店"}
          </span>
        </div>

      </div>

      <div className="p-4 pt-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-base font-semibold text-white">{store.name}</h3>
            <div className="flex items-center gap-3 mt-1.5">
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-xs font-medium text-amber-400">{store.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <Clock className="w-3 h-3" />
                {store.deliveryTime}
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <MapPin className="w-3 h-3" />
                {formatDistance(store.distance)}
              </div>
            </div>
          </div>
          <motion.div whileHover={{ x: 3 }} className="p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
            <ArrowRight className="w-4 h-4 text-[#22d3ee]" />
          </motion.div>
        </div>

        {tagList.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {tagList.map((tag) => (
              <span key={tag} className="px-2 py-0.5 rounded-md bg-white/[0.03] border border-white/[0.05] text-[10px] text-slate-400">{tag}</span>
            ))}
          </div>
        )}

        <div className="flex items-center gap-4 mt-3 pt-3 border-t border-white/[0.04]">
          <span className="text-[10px] text-slate-500">起送 ¥{store.minOrder}</span>
          <span className="text-[10px] text-slate-500">配送 ¥{store.deliveryFee}</span>
          <span className="text-[10px] text-slate-500">月售 {store.monthlySales}</span>
        </div>
      </div>
    </motion.div>
  );
}
