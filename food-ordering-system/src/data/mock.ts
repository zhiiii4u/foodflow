// ============================================================
// 模拟数据 - 网上订餐平台 (Mock Data)
// ============================================================
import type { User, Store, Dish, Order, Rider, DashboardStats } from "../types";

export const mockUsers: User[] = [
  { id: "u1", username: "美食家小王", phone: "13800001111", avatar: "", role: "customer", token: "token_customer_001", createdAt: "2025-01-15" },
  { id: "u2", username: "川味轩老板", phone: "13800002222", avatar: "", role: "merchant", token: "token_merchant_001", createdAt: "2025-01-10" },
];

export const mockStores: Store[] = [
  {
    id: "s1", name: "川味轩", description: "正宗川菜，麻辣鲜香，传承三代人的老味道。每日新鲜食材，品质保证。", coverImage: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80",
    logo: "", rating: 4.8, distance: 350, deliveryTime: "25-35分钟", minOrder: 20, deliveryFee: 5,
    categories: ["热门推荐", "经典川菜", "小吃凉菜", "汤品主食"],
    address: "成都市锦江区春熙路88号", phone: "028-88888888", status: "open", monthlySales: 3280, tags: ["川菜", "辣味", "老字号"],
  },
  {
    id: "s2", name: "粤点居", description: "精致粤式点心，现点现蒸，传承广式茶楼文化。", coverImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    logo: "", rating: 4.7, distance: 520, deliveryTime: "30-40分钟", minOrder: 25, deliveryFee: 3,
    categories: ["招牌点心", "蒸品", "煎炸", "甜品"],
    address: "广州市天河区体育西路12号", phone: "020-66666666", status: "open", monthlySales: 2560, tags: ["粤菜", "点心", "茶楼"],
  },
  {
    id: "s3", name: "深夜食堂", description: "日式居酒屋风格，拉面、烤串、清酒，治愈你的夜晚。", coverImage: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80",
    logo: "", rating: 4.6, distance: 1200, deliveryTime: "35-45分钟", minOrder: 30, deliveryFee: 8,
    categories: ["拉面", "烤物", "小食", "饮品"],
    address: "上海市静安区南京西路1688号", phone: "021-55555555", status: "open", monthlySales: 1890, tags: ["日料", "拉面", "深夜"],
  },
  {
    id: "s4", name: "轻食主义", description: "健康轻食，沙拉、谷物碗、鲜榨果汁，你的身体会感谢你。", coverImage: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80",
    logo: "", rating: 4.5, distance: 800, deliveryTime: "20-30分钟", minOrder: 15, deliveryFee: 0,
    categories: ["沙拉", "谷物碗", "果汁", "三明治"],
    address: "北京市朝阳区三里屯太古里", phone: "010-33333333", status: "busy", monthlySales: 1420, tags: ["轻食", "健康", "沙拉"],
  },
  {
    id: "s5", name: "蜀九香火锅", description: "九宫格老火锅，牛油锅底现炒，鲜毛肚每日空运。", coverImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80",
    logo: "", rating: 4.9, distance: 650, deliveryTime: "30-40分钟", minOrder: 50, deliveryFee: 10,
    categories: ["锅底", "荤菜", "素菜", "小吃"],
    address: "重庆市渝中区解放碑步行街", phone: "023-77777777", status: "open", monthlySales: 4150, tags: ["火锅", "川渝", "人气"],
  },
  {
    id: "s6", name: "和风寿司", description: "新鲜刺身与手握寿司，每日日本空运海鲜，Omakase级体验。", coverImage: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80",
    logo: "", rating: 4.8, distance: 1500, deliveryTime: "35-50分钟", minOrder: 40, deliveryFee: 12,
    categories: ["刺身", "寿司", "卷物", "前菜"],
    address: "深圳市南山区科技园路1号", phone: "0755-99999999", status: "open", monthlySales: 2200, tags: ["日料", "寿司", "新鲜"],
  },
];

export const mockDishes: Dish[] = [
  // 川味轩 (s1)
  { id: "d1", storeId: "s1", categoryId: "热门推荐", name: "麻婆豆腐", description: "嫩豆腐配牛肉末，麻辣鲜香，下饭神器", image: "https://images.unsplash.com/photo-1582453969567-4953ad527488?w=400&q=80", price: 28, originalPrice: 35, sales: 1520, rating: 4.8, status: "on", tags: ["辣", "招牌"], isPopular: true, isNew: false },
  { id: "d2", storeId: "s1", categoryId: "热门推荐", name: "水煮牛肉", description: "精选牛里脊，刀口辣椒现泼，嫩滑过瘾", image: "https://images.unsplash.com/photo-1542367592-8849eb950fd8?w=400&q=80", price: 58, originalPrice: 68, sales: 980, rating: 4.9, status: "on", tags: ["辣", "招牌"], isPopular: true, isNew: false },
  { id: "d3", storeId: "s1", categoryId: "经典川菜", name: "宫保鸡丁", description: "花生与鸡丁的经典组合，荔枝味型", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&q=80", price: 32, sales: 780, rating: 4.7, status: "on", tags: ["经典"], isPopular: false, isNew: false },
  { id: "d4", storeId: "s1", categoryId: "经典川菜", name: "回锅肉", description: "二刀肉配蒜苗，灯盏窝卷起，肥而不腻", image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&q=80", price: 36, sales: 650, rating: 4.6, status: "on", tags: ["经典"], isPopular: false, isNew: false },
  { id: "d5", storeId: "s1", categoryId: "小吃凉菜", name: "红油抄手", description: "手工包制，红油浇汁，一口一个", image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80", price: 18, sales: 420, rating: 4.5, status: "on", tags: ["小吃"], isPopular: false, isNew: true },
  { id: "d6", storeId: "s1", categoryId: "汤品主食", name: "酸辣粉", description: "红薯粉配酸辣汤底，开胃解腻", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80", price: 15, sales: 890, rating: 4.6, status: "on", tags: ["主食"], isPopular: true, isNew: false },

  // 粤点居 (s2)
  { id: "d7", storeId: "s2", categoryId: "招牌点心", name: "虾饺皇", description: "薄皮大虾，每只3只鲜虾仁，晶莹剔透", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80", price: 32, sales: 2100, rating: 4.9, status: "on", tags: ["招牌"], isPopular: true, isNew: false },
  { id: "d8", storeId: "s2", categoryId: "招牌点心", name: "流沙包", description: "咸蛋黄流心，一口爆浆，甜咸交融", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80", price: 22, sales: 1800, rating: 4.8, status: "on", tags: ["招牌"], isPopular: true, isNew: false },
  { id: "d9", storeId: "s2", categoryId: "蒸品", name: "豉汁蒸排骨", description: "精选肋排，豉汁入味，软烂脱骨", image: "https://images.unsplash.com/photo-1432139509613-5c4255a1d179?w=400&q=80", price: 28, sales: 560, rating: 4.6, status: "on", tags: [], isPopular: false, isNew: false },
  { id: "d10", storeId: "s2", categoryId: "蒸品", name: "凤爪", description: "酱汁浓郁，软糯Q弹，一吮脱骨", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80", price: 25, sales: 720, rating: 4.7, status: "on", tags: ["人气"], isPopular: false, isNew: false },
  { id: "d11", storeId: "s2", categoryId: "甜品", name: "杨枝甘露", description: "芒果+西柚+西米，港式经典甜品", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80", price: 18, sales: 340, rating: 4.5, status: "on", tags: ["甜品"], isPopular: false, isNew: true },

  // 深夜食堂 (s3)
  { id: "d12", storeId: "s3", categoryId: "拉面", name: "豚骨拉面", description: "36小时熬制豚骨汤底，溏心蛋+叉烧", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80", price: 42, sales: 1600, rating: 4.9, status: "on", tags: ["招牌"], isPopular: true, isNew: false },
  { id: "d13", storeId: "s3", categoryId: "拉面", name: "味增拉面", description: "北海道风味味增汤底，浓郁不腻", image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=400&q=80", price: 38, sales: 820, rating: 4.7, status: "on", tags: [], isPopular: false, isNew: false },
  { id: "d14", storeId: "s3", categoryId: "烤物", name: "烤鸡翅串", description: "照烧酱烤，外焦里嫩，3串起售", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80", price: 15, sales: 650, rating: 4.5, status: "on", tags: ["人气"], isPopular: false, isNew: false },

  // 轻食主义 (s4)
  { id: "d15", storeId: "s4", categoryId: "沙拉", name: "牛油果鸡肉沙拉", description: "新鲜牛油果+鸡胸肉+混合生菜+油醋汁", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80", price: 38, sales: 920, rating: 4.6, status: "on", tags: ["健康"], isPopular: true, isNew: false },
  { id: "d16", storeId: "s4", categoryId: "谷物碗", name: "三文鱼波奇碗", description: "挪威三文鱼+寿司饭+牛油果+海苔", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80", price: 48, sales: 560, rating: 4.8, status: "on", tags: ["人气"], isPopular: true, isNew: true },
  { id: "d17", storeId: "s4", categoryId: "果汁", name: "绿光森林", description: "菠菜+苹果+黄瓜+柠檬，排毒养颜", image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80", price: 25, sales: 320, rating: 4.4, status: "on", tags: [], isPopular: false, isNew: false },

  // 蜀九香火锅 (s5)
  { id: "d18", storeId: "s5", categoryId: "锅底", name: "经典牛油九宫格", description: "现炒牛油锅底，花椒辣椒比例完美", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80", price: 68, sales: 2800, rating: 4.9, status: "on", tags: ["必点"], isPopular: true, isNew: false },
  { id: "d19", storeId: "s5", categoryId: "荤菜", name: "鲜毛肚", description: "每日空运鲜毛肚，七上八下15秒", image: "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=400&q=80", price: 58, sales: 3100, rating: 4.9, status: "on", tags: ["人气"], isPopular: true, isNew: false },
  { id: "d20", storeId: "s5", categoryId: "荤菜", name: "鲜鸭肠", description: "脆嫩爽口，涮8秒最佳", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80", price: 32, sales: 1800, rating: 4.7, status: "on", tags: [], isPopular: false, isNew: false },
  { id: "d21", storeId: "s5", categoryId: "小吃", name: "红糖糍粑", description: "外酥里糯，红糖浇汁，黄豆粉增香", image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&q=80", price: 18, sales: 1200, rating: 4.8, status: "on", tags: ["甜品"], isPopular: true, isNew: false },

  // 和风寿司 (s6)
  { id: "d22", storeId: "s6", categoryId: "刺身", name: "三文鱼刺身", description: "挪威三文鱼，厚切8片，油脂丰富", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80", price: 68, sales: 980, rating: 4.8, status: "on", tags: ["鲜美"], isPopular: true, isNew: false },
  { id: "d23", storeId: "s6", categoryId: "寿司", name: "鳗鱼寿司", description: "蒲烧鳗鱼+寿司饭，2贯", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80", price: 38, sales: 720, rating: 4.7, status: "on", tags: [], isPopular: false, isNew: false },
  { id: "d24", storeId: "s6", categoryId: "卷物", name: "彩虹卷", description: "多种鱼生包裹，色彩缤纷，8切", image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80", price: 58, sales: 450, rating: 4.6, status: "on", tags: ["颜值"], isPopular: false, isNew: true },
];

export const mockOrders: Order[] = [
  {
    id: "ORD20250101", userId: "u1", storeId: "s1", storeName: "川味轩",
    items: [{ dishId: "d1", dishName: "麻婆豆腐", dishImage: "", price: 28, quantity: 2 }, { dishId: "d2", dishName: "水煮牛肉", dishImage: "", price: 58, quantity: 1 }],
    totalAmount: 114, deliveryFee: 5, discount: 8, finalAmount: 111, status: "completed", paymentStatus: "paid",
    deliveryAddress: "成都市高新区天府大道999号", contactPhone: "13800001111", note: "少放盐", riderName: "张师傅", riderPhone: "13900000001",
    createdAt: "2025-06-15T10:30:00", updatedAt: "2025-06-15T11:45:00",
  },
  {
    id: "ORD20250102", userId: "u1", storeId: "s2", storeName: "粤点居",
    items: [{ dishId: "d7", dishName: "虾饺皇", dishImage: "", price: 32, quantity: 1 }, { dishId: "d8", dishName: "流沙包", dishImage: "", price: 22, quantity: 2 }],
    totalAmount: 76, deliveryFee: 3, discount: 0, finalAmount: 79, status: "delivering", paymentStatus: "paid",
    deliveryAddress: "成都市高新区天府大道999号", contactPhone: "13800001111", note: "", riderName: "李师傅", riderPhone: "13900000002",
    createdAt: "2025-06-15T12:00:00", updatedAt: "2025-06-15T12:30:00",
  },
  {
    id: "ORD20250103", userId: "u1", storeId: "s3", storeName: "深夜食堂",
    items: [{ dishId: "d12", dishName: "豚骨拉面", dishImage: "", price: 42, quantity: 1 }],
    totalAmount: 42, deliveryFee: 8, discount: 0, finalAmount: 50, status: "pending", paymentStatus: "unpaid",
    deliveryAddress: "成都市高新区天府大道999号", contactPhone: "13800001111", note: "",
    createdAt: "2025-06-15T13:15:00", updatedAt: "2025-06-15T13:15:00",
  },
  {
    id: "ORD20250104", userId: "u1", storeId: "s5", storeName: "蜀九香火锅",
    items: [{ dishId: "d18", dishName: "经典牛油九宫格", dishImage: "", price: 68, quantity: 1 }, { dishId: "d19", dishName: "鲜毛肚", dishImage: "", price: 58, quantity: 2 }, { dishId: "d21", dishName: "红糖糍粑", dishImage: "", price: 18, quantity: 1 }],
    totalAmount: 202, deliveryFee: 10, discount: 8, finalAmount: 204, status: "accepted", paymentStatus: "paid",
    deliveryAddress: "成都市高新区天府大道999号", contactPhone: "13800001111", note: "鸳鸯锅底",
    createdAt: "2025-06-14T18:00:00", updatedAt: "2025-06-14T18:15:00",
  },
  {
    id: "ORD20250105", userId: "u1", storeId: "s4", storeName: "轻食主义",
    items: [{ dishId: "d15", dishName: "牛油果鸡肉沙拉", dishImage: "", price: 38, quantity: 1 }],
    totalAmount: 38, deliveryFee: 0, discount: 0, finalAmount: 38, status: "cancelled", paymentStatus: "refunded",
    deliveryAddress: "成都市高新区天府大道999号", contactPhone: "13800001111", note: "",
    createdAt: "2025-06-13T11:00:00", updatedAt: "2025-06-13T11:20:00",
  },
];

export const mockRiders: Rider[] = [
  { id: "r1", name: "张师傅", phone: "13900000001", avatar: "", status: "busy", currentOrders: 3, rating: 4.9 },
  { id: "r2", name: "李师傅", phone: "13900000002", avatar: "", status: "busy", currentOrders: 1, rating: 4.7 },
  { id: "r3", name: "王师傅", phone: "13900000003", avatar: "", status: "available", currentOrders: 0, rating: 4.8 },
  { id: "r4", name: "赵师傅", phone: "13900000004", avatar: "", status: "available", currentOrders: 0, rating: 4.5 },
  { id: "r5", name: "刘师傅", phone: "13900000005", avatar: "", status: "offline", currentOrders: 0, rating: 4.6 },
];

export const mockDashboardStats: DashboardStats = {
  todayOrders: 128,
  todayRevenue: 8650,
  totalDishes: 48,
  totalStores: 6,
  activeUsers: 2340,
  orderGrowth: 12.5,
  revenueGrowth: 8.3,
  popularDishes: [
    { name: "鲜毛肚", sales: 3100 },
    { name: "经典牛油九宫格", sales: 2800 },
    { name: "虾饺皇", sales: 2100 },
    { name: "流沙包", sales: 1800 },
    { name: "豚骨拉面", sales: 1600 },
  ],
  revenueChart: [
    { date: "周一", amount: 4200 }, { date: "周二", amount: 3800 }, { date: "周三", amount: 5100 },
    { date: "周四", amount: 4700 }, { date: "周五", amount: 7200 }, { date: "周六", amount: 8650 },
    { date: "周日", amount: 6500 },
  ],
  orderChart: [
    { date: "周一", count: 68 }, { date: "周二", count: 62 }, { date: "周三", count: 78 },
    { date: "周四", count: 72 }, { date: "周五", count: 105 }, { date: "周六", count: 128 },
    { date: "周日", count: 95 },
  ],
};
