// ============================================================
// API 请求层 — 对接 Spring Boot 后端 (http://localhost:8081)
// Vite proxy: /api → http://localhost:8081/api
// ============================================================

import axios, { AxiosError } from "axios";
import type {
  ApiResponse, User, Store, Dish, Order, Rider,
  DashboardStats, PaginatedData, CartItem,
} from "../types";

// 创建 axios 实例
const http = axios.create({
  baseURL: "/api",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// 请求拦截器：自动附加 Token
http.interceptors.request.use((config) => {
  const token = localStorage.getItem("food_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 响应拦截器：统一处理错误 + 提取 data
http.interceptors.response.use(
  (res) => res.data,
  (err: AxiosError<ApiResponse>) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("food_token");
      localStorage.removeItem("food_user");
    }
    // 返回统一格式的错误对象，避免未处理的 Promise rejection
    const msg = err.response?.data?.message || err.message || "网络错误";
    const code = err.response?.status || 500;
    return Promise.resolve({ code, message: msg, data: null } as ApiResponse);
  }
);

// ============ 认证 API ============

/** POST /api/auth/login */
export async function loginApi(username: string, password: string): Promise<ApiResponse<User>> {
  const res = await http.post<ApiResponse<{ token: string; user: User }>>("/auth/login", { username, password });
  if (res.code !== 200) return res as unknown as ApiResponse<User>;
  const user = { ...res.data.user, token: res.data.token };
  localStorage.setItem("food_token", res.data.token);
  localStorage.setItem("food_user", JSON.stringify(user));
  return { code: res.code, message: res.message, data: user };
}

/** POST /api/auth/register */
export async function registerApi(data: {
  username: string; phone: string; password: string; code: string; role: string;
}): Promise<ApiResponse<User>> {
  const res = await http.post<ApiResponse<{ token: string; user: User }>>("/auth/register", data);
  if (res.code !== 200) return res as unknown as ApiResponse<User>;
  const user = { ...res.data.user, token: res.data.token };
  localStorage.setItem("food_token", res.data.token);
  localStorage.setItem("food_user", JSON.stringify(user));
  return { code: res.code, message: res.message, data: user };
}

export function logoutApi(): void {
  localStorage.removeItem("food_token");
  localStorage.removeItem("food_user");
}

// ============ 商家 API ============

/** GET /api/stores */
export async function getStoresApi(params: {
  page?: number; pageSize?: number; keyword?: string; sort?: string;
}): Promise<ApiResponse<PaginatedData<Store>>> {
  return http.get("/stores", { params });
}

/** GET /api/stores/:id */
export async function getStoreDetailApi(id: string): Promise<ApiResponse<Store>> {
  return http.get(`/stores/${id}`);
}

/** POST /api/stores (商家端) */
export async function createStoreApi(data: Partial<Store>): Promise<ApiResponse<Store>> {
  return http.post("/stores", data);
}

/** PUT /api/stores/:id (商家端) */
export async function updateStoreApi(id: string, data: Partial<Store>): Promise<ApiResponse<Store>> {
  return http.put(`/stores/${id}`, data);
}

/** DELETE /api/stores/:id (商家端) */
export async function deleteStoreApi(id: string): Promise<ApiResponse<null>> {
  return http.delete(`/stores/${id}`);
}

// ============ 菜品 API ============

/** GET /api/dishes */
export async function getDishesApi(params: {
  storeId?: string; categoryId?: string; page?: number; pageSize?: number; keyword?: string;
}): Promise<ApiResponse<PaginatedData<Dish>>> {
  return http.get("/dishes", { params });
}

/** POST /api/dishes (商家端) */
export async function createDishApi(data: Partial<Dish>): Promise<ApiResponse<Dish>> {
  return http.post("/dishes", data);
}

/** PUT /api/dishes/:id (商家端) */
export async function updateDishApi(id: string, data: Partial<Dish>): Promise<ApiResponse<Dish>> {
  return http.put(`/dishes/${id}`, data);
}

/** DELETE /api/dishes/:id (商家端) */
export async function deleteDishApi(id: string): Promise<ApiResponse<null>> {
  return http.delete(`/dishes/${id}`);
}

// ============ 订单 API ============

/** POST /api/orders */
export async function createOrderApi(data: {
  storeId: string; items: CartItem[]; deliveryAddress: string; contactPhone: string; note: string;
}): Promise<ApiResponse<Order>> {
  // 转换格式：CartItem[] → { dishId, quantity }[]
  const items = data.items.map((i) => ({ dishId: Number(i.dish.id), quantity: i.quantity }));
  return http.post("/orders", {
    storeId: Number(data.storeId),
    items,
    deliveryAddress: data.deliveryAddress,
    contactPhone: data.contactPhone,
    note: data.note,
  });
}

/** GET /api/orders */
export async function getOrdersApi(params: {
  status?: string; page?: number; pageSize?: number; role?: string;
}): Promise<ApiResponse<PaginatedData<Order>>> {
  return http.get("/orders", { params });
}

/** PUT /api/orders/:id/status (商家端) */
export async function updateOrderStatusApi(id: string, status: string): Promise<ApiResponse<Order>> {
  return http.put(`/orders/${id}/status`, { status });
}

// ============ 支付 API ============

/** POST /api/payment/pay */
export async function payOrderApi(orderId: string): Promise<ApiResponse<{ paid: boolean }>> {
  return http.post("/payment/pay", { orderId: Number(orderId) });
}

// ============ 配送 API ============

/** GET /api/riders */
export async function getRidersApi(): Promise<ApiResponse<Rider[]>> {
  return http.get("/riders");
}

/** POST /api/orders/:id/assign-rider (商家端) */
export async function assignRiderApi(orderId: string, riderId: string): Promise<ApiResponse<null>> {
  return http.post(`/orders/${orderId}/assign-rider`, { riderId: Number(riderId) });
}

// ============ Dashboard API ============

/** GET /api/dashboard/stats */
export async function getDashboardStatsApi(): Promise<ApiResponse<DashboardStats>> {
  return http.get("/dashboard/stats");
}

// ============ 文件上传 API ============

/** POST /api/upload/image */
export async function uploadImageApi(file: File): Promise<ApiResponse<{ url: string }>> {
  const formData = new FormData();
  formData.append("file", file);
  return http.post("/upload/image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
}
