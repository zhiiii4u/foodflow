// ============================================================
// 购物车状态管理 - Zustand Store
// ============================================================
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CartItem, Dish } from "../types";

interface CartState {
  items: CartItem[];
  isOpen: boolean;

  addItem: (dish: Dish, storeId: string, storeName: string) => void;
  removeItem: (dishId: string) => void;
  updateQuantity: (dishId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setCartOpen: (open: boolean) => void;

  // 计算属性
  getTotalAmount: () => number;
  getTotalCount: () => number;
  getStoreId: () => string | null;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (dish, storeId, storeName) => {
        const current = get().items;
        // 如果购物车中有其他店的商品，清空
        if (current.length > 0 && current[0].storeId !== storeId) {
          if (!confirm("购物车中有其他店铺的商品，是否清空并添加新商品？")) return;
          set({ items: [{ dish, quantity: 1, storeId, storeName }], isOpen: true });
          return;
        }
        const existing = current.find((i) => i.dish.id === dish.id);
        if (existing) {
          set({
            items: current.map((i) =>
              i.dish.id === dish.id ? { ...i, quantity: i.quantity + 1 } : i
            ),
            isOpen: true,
          });
        } else {
          set({ items: [...current, { dish, quantity: 1, storeId, storeName }], isOpen: true });
        }
      },

      removeItem: (dishId) => set((s) => ({ items: s.items.filter((i) => i.dish.id !== dishId) })),

      updateQuantity: (dishId, quantity) => {
        if (quantity <= 0) {
          set((s) => ({ items: s.items.filter((i) => i.dish.id !== dishId) }));
          return;
        }
        set((s) => ({ items: s.items.map((i) => (i.dish.id === dishId ? { ...i, quantity } : i)) }));
      },

      clearCart: () => set({ items: [] }),

      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
      setCartOpen: (open) => set({ isOpen: open }),

      getTotalAmount: () => get().items.reduce((sum, i) => sum + i.dish.price * i.quantity, 0),
      getTotalCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
      getStoreId: () => (get().items.length > 0 ? get().items[0].storeId : null),
    }),
    { name: "food-cart-storage", partialize: (state) => ({ items: state.items }) }
  )
);
