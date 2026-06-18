// ============================================================
// DashboardLayout - 全局布局组件
// ============================================================
import { Outlet, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { useAuthStore } from "@/stores/authStore";
import { AuthModal } from "@/components/modals/AuthModal";
import { CartDrawer } from "@/components/cards/CartDrawer";

export function DashboardLayout() {
  const location = useLocation();
  const resetKey = useAuthStore((s) => s.resetKey);
  const isMerchant = location.pathname.startsWith("/merchant");

  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main
          className={cn(
            "flex-1 min-h-[calc(100vh-4rem)]",
            isMerchant ? "lg:ml-[264px]" : ""
          )}
        >
          <div className="p-4 lg:p-6 lg:pt-8 max-w-[1440px] mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
      <AuthModal key={resetKey} />
      <CartDrawer />
    </div>
  );
}
