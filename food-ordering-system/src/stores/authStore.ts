// ============================================================
// 认证状态管理 - Zustand Store
// ============================================================
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, UserRole } from "../types";

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  showAuthModal: boolean;

  login: (user: User) => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  setShowAuthModal: (show: boolean) => void;
  resetForm: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      showAuthModal: false,

      login: (user) => set({ user, token: user.token, isAuthenticated: true, showAuthModal: false }),
      logout: () => {
        localStorage.removeItem("food_token");
        localStorage.removeItem("food_user");
        set({ user: null, token: null, isAuthenticated: false });
      },
      switchRole: (role) => {
        const current = useAuthStore.getState().user;
        if (current) {
          const updated = { ...current, role };
          set({ user: updated });
          localStorage.setItem("food_user", JSON.stringify(updated));
        }
      },
      setShowAuthModal: (show) => set({ showAuthModal: show }),
      resetForm: () => set((s) => ({ resetKey: s.resetKey + 1 })),
    }),
    { name: "food-auth-storage", partialize: (state) => ({ user: state.user, token: state.token, isAuthenticated: state.isAuthenticated }) }
  )
);
