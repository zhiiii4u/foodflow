// ============================================================
// 网上订餐平台 - TypeScript 类型定义
// ============================================================

// 用户角色
export type UserRole = "customer" | "merchant";

// 用户
export interface User {
  id: string;
  username: string;
  phone: string;
  avatar: string;
  role: UserRole;
  token: string;
  createdAt: string;
}

// 商家/门店
export interface Store {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  logo: string;
  rating: number;
  distance: number;
  deliveryTime: string;
  minOrder: number;
  deliveryFee: number;
  categories: string[];
  address: string;
  phone: string;
  status: "open" | "closed" | "busy";
  monthlySales: number;
  tags: string[];
}

// 菜品分类
export interface DishCategory {
  id: string;
  name: string;
  storeId: string;
  sort: number;
}

// 菜品
export interface Dish {
  id: string;
  storeId: string;
  categoryId: string;
  name: string;
  description: string;
  image: string;
  price: number;
  originalPrice?: number;
  sales: number;
  rating: number;
  status: "on" | "off";
  tags: string[];
  isPopular: boolean;
  isNew: boolean;
}

// 购物车项
export interface CartItem {
  dish: Dish;
  quantity: number;
  storeId: string;
  storeName: string;
}

// 订单状态
export type OrderStatus = "pending" | "accepted" | "delivering" | "completed" | "cancelled";

// 支付状态
export type PaymentStatus = "unpaid" | "paid" | "refunded";

// 订单
export interface Order {
  id: string;
  userId: string;
  storeId: string;
  storeName: string;
  items: OrderItem[];
  totalAmount: number;
  deliveryFee: number;
  discount: number;
  finalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  deliveryAddress: string;
  contactPhone: string;
  note: string;
  riderName?: string;
  riderPhone?: string;
  createdAt: string;
  updatedAt: string;
}

// 订单项
export interface OrderItem {
  dishId: string;
  dishName: string;
  dishImage: string;
  price: number;
  quantity: number;
}

// 配送员
export interface Rider {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  status: "available" | "busy" | "offline";
  currentOrders: number;
  rating: number;
}

// 统计数据
export interface DashboardStats {
  todayOrders: number;
  todayRevenue: number;
  totalDishes: number;
  totalStores: number;
  activeUsers: number;
  orderGrowth: number;
  revenueGrowth: number;
  popularDishes: { name: string; sales: number }[];
  revenueChart: { date: string; amount: number }[];
  orderChart: { date: string; count: number }[];
}

// API 响应格式
export interface ApiResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

// 分页
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
}

export interface PaginatedData<T> {
  list: T[];
  pagination: Pagination;
}
