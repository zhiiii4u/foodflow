// ============================================================
// FoodCard - 菜品卡片
// ============================================================
import { motion } from "framer-motion";
import { Plus, Star, Flame } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import type { Dish } from "@/types";
import { useCartStore } from "@/stores/cartStore";

interface FoodCardProps {
  dish: Dish;
  storeId: string;
  storeName: string;
  className?: string;
}

export function FoodCard({ dish, storeId, storeName, className }: FoodCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "glass rounded-2xl border border-white/[0.06] overflow-hidden group transition-all duration-300 hover:border-white/[0.12] hover:shadow-[0_0_30px_rgba(34,211,238,0.05)]",
        className
      )}
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img src={dish.image} alt={dish.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          {dish.isPopular && <span className="px-2 py-1 rounded-lg bg-[#22d3ee]/20 border border-[#22d3ee]/30 text-[#22d3ee] text-[10px] font-semibold backdrop-blur-sm flex items-center gap-1"><Flame className="w-3 h-3" />热门</span>}
          {dish.isNew && <span className="px-2 py-1 rounded-lg bg-[#8b5cf6]/20 border border-[#8b5cf6]/30 text-[#8b5cf6] text-[10px] font-semibold backdrop-blur-sm">新品</span>}
        </div>
        {/* Price Tag */}
        <div className="absolute bottom-3 right-3">
          <div className="flex items-baseline gap-0.5">
            <span className="text-xs text-[#22d3ee]">¥</span>
            <span className="text-xl font-bold text-white">{dish.price}</span>
            {dish.originalPrice && dish.originalPrice > dish.price && (
              <span className="text-xs text-slate-500 line-through ml-1">¥{dish.originalPrice}</span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-white truncate">{dish.name}</h3>
            <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{dish.description}</p>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-xs text-slate-400">{dish.rating}</span>
            <span className="text-[10px] text-slate-600">· 月售{dish.sales}</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
            onClick={() => addItem(dish, storeId, storeName)}
            className="p-2 rounded-xl bg-gradient-to-r from-[#22d3ee]/20 to-[#8b5cf6]/20 border border-white/[0.08] text-[#22d3ee] hover:from-[#22d3ee]/30 hover:to-[#8b5cf6]/30 hover:text-white transition-all"
          >
            <Plus className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
