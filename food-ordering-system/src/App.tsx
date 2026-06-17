// ============================================================
// App.tsx - 路由配置 & 全局入口
// ============================================================
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ProtectedRoute } from "@/components/layout/ProtectedRoute";

// Lazy load pages
const HomePage = lazy(() => import("@/pages/customer/HomePage"));
const StoreListPage = lazy(() => import("@/pages/customer/StoreListPage"));
const StoreDetailPage = lazy(() => import("@/pages/customer/StoreDetailPage"));
const CheckoutPage = lazy(() => import("@/pages/customer/CheckoutPage"));
const MyOrdersPage = lazy(() => import("@/pages/customer/MyOrdersPage"));
const DashboardPage = lazy(() => import("@/pages/merchant/DashboardPage"));
const StoreManagePage = lazy(() => import("@/pages/merchant/StoreManagePage"));
const DishManagePage = lazy(() => import("@/pages/merchant/DishManagePage"));
const OrderManagePage = lazy(() => import("@/pages/merchant/OrderManagePage"));
const DeliveryManagePage = lazy(() => import("@/pages/merchant/DeliveryManagePage"));
const AnalyticsPage = lazy(() => import("@/pages/merchant/AnalyticsPage"));

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-8 h-8 border-2 border-[#22d3ee]/30 border-t-[#22d3ee] rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route element={<DashboardLayout />}>
            {/* 用户端路由 */}
            <Route path="/" element={<HomePage />} />
            <Route path="/stores" element={<StoreListPage />} />
            <Route path="/store/:id" element={<StoreDetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/my-orders" element={
              <ProtectedRoute requireRole="customer"><MyOrdersPage /></ProtectedRoute>
            } />

            {/* 商家端路由 */}
            <Route path="/merchant">
              <Route index element={<Navigate to="/merchant/dashboard" replace />} />
              <Route path="dashboard" element={
                <ProtectedRoute requireRole="merchant"><DashboardPage /></ProtectedRoute>
              } />
              <Route path="stores" element={
                <ProtectedRoute requireRole="merchant"><StoreManagePage /></ProtectedRoute>
              } />
              <Route path="dishes" element={
                <ProtectedRoute requireRole="merchant"><DishManagePage /></ProtectedRoute>
              } />
              <Route path="orders" element={
                <ProtectedRoute requireRole="merchant"><OrderManagePage /></ProtectedRoute>
              } />
              <Route path="delivery" element={
                <ProtectedRoute requireRole="merchant"><DeliveryManagePage /></ProtectedRoute>
              } />
              <Route path="analytics" element={
                <ProtectedRoute requireRole="merchant"><AnalyticsPage /></ProtectedRoute>
              } />
            </Route>

            {/* 404 */}
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center py-20">
                <p className="text-6xl font-bold text-white/[0.05] mb-4">404</p>
                <p className="text-slate-400">页面未找到</p>
              </div>
            } />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
