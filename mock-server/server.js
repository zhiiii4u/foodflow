// ============================================================
// FoodFlow Mock API Server (Node.js + Express)
// 接口规范与 Spring Boot 后端完全一致
// 端口: 8081
// ============================================================

const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 8081;
const JWT_SECRET = "FoodFlowSecretKey2025!@#JWTTokenForFoodOrderingPlatform";
const JWT_EXPIRATION = "24h";

// Middleware
app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// 确保 uploads 目录存在
if (!fs.existsSync("./uploads")) fs.mkdirSync("./uploads");

// Multer 文件上传配置
const storage = multer.diskStorage({
  destination: "./uploads/",
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + "-" + Math.round(Math.random() * 1e9) + ext);
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

// ============================================================
// 模拟数据
// ============================================================
const users = [
  { id: 99, username: "customer", password: bcrypt.hashSync("123456", 10), phone: "13800000001", avatar: "", role: "customer", status: 1, createdAt: "2025-06-01" },
  { id: 100, username: "merchant", password: bcrypt.hashSync("123456", 10), phone: "13800000002", avatar: "", role: "merchant", status: 1, createdAt: "2025-06-01" },
  { id: 1, username: "美食家小王", password: bcrypt.hashSync("123456", 10), phone: "13800001111", avatar: "", role: "customer", status: 1, createdAt: "2025-01-15" },
  { id: 2, username: "川味轩老板", password: bcrypt.hashSync("123456", 10), phone: "13800002222", avatar: "", role: "merchant", status: 1, createdAt: "2025-01-10" },
];

const stores = [
  { id: 1, name: "川味轩", description: "正宗川菜，麻辣鲜香，传承三代人的老味道。", coverImage: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80", logo: "", rating: 4.8, distance: 350, deliveryTime: "25-35分钟", minOrder: 20, deliveryFee: 5, address: "成都市锦江区春熙路88号", phone: "028-88888888", status: "open", monthlySales: 3280, tags: "川菜,辣味,老字号", categories: "热门推荐,经典川菜,小吃凉菜,汤品主食", userId: 2 },
  { id: 2, name: "粤点居", description: "精致粤式点心，现点现蒸，传承广式茶楼文化。", coverImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", logo: "", rating: 4.7, distance: 520, deliveryTime: "30-40分钟", minOrder: 25, deliveryFee: 3, address: "广州市天河区体育西路12号", phone: "020-66666666", status: "open", monthlySales: 2560, tags: "粤菜,点心,茶楼", categories: "招牌点心,蒸品,煎炸,甜品", userId: 2 },
  { id: 3, name: "深夜食堂", description: "日式居酒屋风格", coverImage: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80", logo: "", rating: 4.6, distance: 1200, deliveryTime: "35-45分钟", minOrder: 30, deliveryFee: 8, address: "上海市静安区南京西路1688号", phone: "021-55555555", status: "open", monthlySales: 1890, tags: "日料,拉面,深夜", categories: "拉面,烤物,小食,饮品", userId: 2 },
  { id: 4, name: "轻食主义", description: "健康轻食", coverImage: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80", logo: "", rating: 4.5, distance: 800, deliveryTime: "20-30分钟", minOrder: 15, deliveryFee: 0, address: "北京市朝阳区三里屯太古里", phone: "010-33333333", status: "busy", monthlySales: 1420, tags: "轻食,健康,沙拉", categories: "沙拉,谷物碗,果汁,三明治", userId: 2 },
  { id: 5, name: "蜀九香火锅", description: "九宫格老火锅", coverImage: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80", logo: "", rating: 4.9, distance: 650, deliveryTime: "30-40分钟", minOrder: 50, deliveryFee: 10, address: "重庆市渝中区解放碑步行街", phone: "023-77777777", status: "open", monthlySales: 4150, tags: "火锅,川渝,人气", categories: "锅底,荤菜,素菜,小吃", userId: 2 },
  { id: 6, name: "和风寿司", description: "新鲜刺身与手握寿司", coverImage: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80", logo: "", rating: 4.8, distance: 1500, deliveryTime: "35-50分钟", minOrder: 40, deliveryFee: 12, address: "深圳市南山区科技园路1号", phone: "0755-99999999", status: "open", monthlySales: 2200, tags: "日料,寿司,新鲜", categories: "刺身,寿司,卷物,前菜", userId: 2 },
];

const dishes = [
  { id: 1, storeId: 1, categoryId: null, categoryName: "热门推荐", name: "麻婆豆腐", description: "嫩豆腐配牛肉末，麻辣鲜香，下饭神器", image: "https://images.unsplash.com/photo-1582453969567-4953ad527488?w=400&q=80", price: 28, originalPrice: 35, sales: 1520, rating: 4.8, status: "on", tags: "辣,招牌", isPopular: 1, isNew: 0, sort: 0 },
  { id: 2, storeId: 1, categoryId: null, categoryName: "热门推荐", name: "水煮牛肉", description: "精选牛里脊，刀口辣椒现泼，嫩滑过瘾", image: "https://images.unsplash.com/photo-1542367592-8849eb950fd8?w=400&q=80", price: 58, originalPrice: 68, sales: 980, rating: 4.9, status: "on", tags: "辣,招牌", isPopular: 1, isNew: 0, sort: 0 },
  { id: 3, storeId: 1, categoryId: null, categoryName: "经典川菜", name: "宫保鸡丁", description: "花生与鸡丁的经典组合", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&q=80", price: 32, originalPrice: null, sales: 780, rating: 4.7, status: "on", tags: "经典", isPopular: 0, isNew: 0, sort: 0 },
  { id: 4, storeId: 1, categoryId: null, categoryName: "经典川菜", name: "回锅肉", description: "二刀肉配蒜苗", image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&q=80", price: 36, originalPrice: null, sales: 650, rating: 4.6, status: "on", tags: "经典", isPopular: 0, isNew: 0, sort: 0 },
  { id: 5, storeId: 1, categoryId: null, categoryName: "小吃凉菜", name: "红油抄手", description: "手工包制，红油浇汁", image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80", price: 18, originalPrice: null, sales: 420, rating: 4.5, status: "on", tags: "小吃", isPopular: 0, isNew: 1, sort: 0 },
  { id: 6, storeId: 1, categoryId: null, categoryName: "汤品主食", name: "酸辣粉", description: "红薯粉配酸辣汤底", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80", price: 15, originalPrice: null, sales: 890, rating: 4.6, status: "on", tags: "主食", isPopular: 1, isNew: 0, sort: 0 },
  { id: 7, storeId: 2, categoryId: null, categoryName: "招牌点心", name: "虾饺皇", description: "薄皮大虾，每只3只鲜虾仁", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80", price: 32, originalPrice: null, sales: 2100, rating: 4.9, status: "on", tags: "招牌", isPopular: 1, isNew: 0, sort: 0 },
  { id: 8, storeId: 2, categoryId: null, categoryName: "招牌点心", name: "流沙包", description: "咸蛋黄流心，一口爆浆", image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80", price: 22, originalPrice: null, sales: 1800, rating: 4.8, status: "on", tags: "招牌", isPopular: 1, isNew: 0, sort: 0 },
  { id: 9, storeId: 2, categoryId: null, categoryName: "蒸品", name: "豉汁蒸排骨", description: "精选肋排，豉汁入味", image: "https://images.unsplash.com/photo-1432139509613-5c4255a1d179?w=400&q=80", price: 28, originalPrice: null, sales: 560, rating: 4.6, status: "on", tags: "", isPopular: 0, isNew: 0, sort: 0 },
  { id: 10, storeId: 2, categoryId: null, categoryName: "蒸品", name: "凤爪", description: "酱汁浓郁，软糯Q弹", image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80", price: 25, originalPrice: null, sales: 720, rating: 4.7, status: "on", tags: "人气", isPopular: 0, isNew: 0, sort: 0 },
  { id: 11, storeId: 2, categoryId: null, categoryName: "甜品", name: "杨枝甘露", description: "芒果+西柚+西米", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80", price: 18, originalPrice: null, sales: 340, rating: 4.5, status: "on", tags: "甜品", isPopular: 0, isNew: 1, sort: 0 },
  { id: 12, storeId: 3, categoryId: null, categoryName: "拉面", name: "豚骨拉面", description: "36小时熬制豚骨汤底", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80", price: 42, originalPrice: null, sales: 1600, rating: 4.9, status: "on", tags: "招牌", isPopular: 1, isNew: 0, sort: 0 },
  { id: 13, storeId: 3, categoryId: null, categoryName: "拉面", name: "味增拉面", description: "北海道风味味增汤底", image: "https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=400&q=80", price: 38, originalPrice: null, sales: 820, rating: 4.7, status: "on", tags: "", isPopular: 0, isNew: 0, sort: 0 },
  { id: 14, storeId: 3, categoryId: null, categoryName: "烤物", name: "烤鸡翅串", description: "照烧酱烤，外焦里嫩", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80", price: 15, originalPrice: null, sales: 650, rating: 4.5, status: "on", tags: "人气", isPopular: 0, isNew: 0, sort: 0 },
  { id: 15, storeId: 4, categoryId: null, categoryName: "沙拉", name: "牛油果鸡肉沙拉", description: "牛油果+鸡胸肉+混合生菜", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80", price: 38, originalPrice: null, sales: 920, rating: 4.6, status: "on", tags: "健康", isPopular: 1, isNew: 0, sort: 0 },
  { id: 16, storeId: 4, categoryId: null, categoryName: "谷物碗", name: "三文鱼波奇碗", description: "挪威三文鱼+寿司饭+牛油果", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80", price: 48, originalPrice: null, sales: 560, rating: 4.8, status: "on", tags: "人气", isPopular: 1, isNew: 1, sort: 0 },
  { id: 17, storeId: 4, categoryId: null, categoryName: "果汁", name: "绿光森林", description: "菠菜+苹果+黄瓜+柠檬", image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80", price: 25, originalPrice: null, sales: 320, rating: 4.4, status: "on", tags: "", isPopular: 0, isNew: 0, sort: 0 },
  { id: 18, storeId: 5, categoryId: null, categoryName: "锅底", name: "经典牛油九宫格", description: "现炒牛油锅底", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80", price: 68, originalPrice: null, sales: 2800, rating: 4.9, status: "on", tags: "必点", isPopular: 1, isNew: 0, sort: 0 },
  { id: 19, storeId: 5, categoryId: null, categoryName: "荤菜", name: "鲜毛肚", description: "每日空运鲜毛肚", image: "https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=400&q=80", price: 58, originalPrice: null, sales: 3100, rating: 4.9, status: "on", tags: "人气", isPopular: 1, isNew: 0, sort: 0 },
  { id: 20, storeId: 5, categoryId: null, categoryName: "荤菜", name: "鲜鸭肠", description: "脆嫩爽口", image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80", price: 32, originalPrice: null, sales: 1800, rating: 4.7, status: "on", tags: "", isPopular: 0, isNew: 0, sort: 0 },
  { id: 21, storeId: 5, categoryId: null, categoryName: "小吃", name: "红糖糍粑", description: "外酥里糯", image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&q=80", price: 18, originalPrice: null, sales: 1200, rating: 4.8, status: "on", tags: "甜品", isPopular: 1, isNew: 0, sort: 0 },
  { id: 22, storeId: 6, categoryId: null, categoryName: "刺身", name: "三文鱼刺身", description: "挪威三文鱼，厚切8片", image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80", price: 68, originalPrice: null, sales: 980, rating: 4.8, status: "on", tags: "鲜美", isPopular: 1, isNew: 0, sort: 0 },
  { id: 23, storeId: 6, categoryId: null, categoryName: "寿司", name: "鳗鱼寿司", description: "蒲烧鳗鱼+寿司饭", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80", price: 38, originalPrice: null, sales: 720, rating: 4.7, status: "on", tags: "", isPopular: 0, isNew: 0, sort: 0 },
  { id: 24, storeId: 6, categoryId: null, categoryName: "卷物", name: "彩虹卷", description: "多种鱼生包裹", image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80", price: 58, originalPrice: null, sales: 450, rating: 4.6, status: "on", tags: "颜值", isPopular: 0, isNew: 1, sort: 0 },
];

const riders = [
  { id: 1, name: "张师傅", phone: "13900000001", avatar: "", status: "busy", currentOrders: 3, rating: 4.9 },
  { id: 2, name: "李师傅", phone: "13900000002", avatar: "", status: "busy", currentOrders: 1, rating: 4.7 },
  { id: 3, name: "王师傅", phone: "13900000003", avatar: "", status: "available", currentOrders: 0, rating: 4.8 },
  { id: 4, name: "赵师傅", phone: "13900000004", avatar: "", status: "available", currentOrders: 0, rating: 4.5 },
  { id: 5, name: "刘师傅", phone: "13900000005", avatar: "", status: "offline", currentOrders: 0, rating: 4.6 },
];

let orders = [];
let orderItems = [];
let orderIdCounter = 1000;

// ============================================================
// JWT 认证中间件
// ============================================================
function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ code: 401, message: "未登录", data: null });
  }
  try {
    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ code: 401, message: "Token 无效或已过期", data: null });
  }
}

function merchantOnly(req, res, next) {
  if (req.user.role !== "merchant") {
    return res.status(403).json({ code: 403, message: "权限不足", data: null });
  }
  next();
}

// ============================================================
// 认证 API
// ============================================================

// POST /api/auth/login
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.json({ code: 400, message: "用户名和密码不能为空", data: null });

  const user = users.find((u) => u.username === username);
  if (!user) return res.json({ code: 401, message: "用户名不存在", data: null });
  if (!bcrypt.compareSync(password, user.password)) return res.json({ code: 401, message: "密码错误", data: null });

  const token = jwt.sign({ userId: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
  const { password: _, ...userData } = user;

  res.json({ code: 200, message: "登录成功", data: { token, user: { ...userData, token, createdAt: user.createdAt } } });
});

// POST /api/auth/register
app.post("/api/auth/register", (req, res) => {
  const { username, phone, password, role } = req.body;
  if (!username || !password) return res.json({ code: 400, message: "参数不完整", data: null });
  if (users.find((u) => u.username === username)) return res.json({ code: 400, message: "用户名已存在", data: null });

  const newUser = {
    id: users.length + 1,
    username,
    password: bcrypt.hashSync(password, 10),
    phone: phone || "",
    avatar: "",
    role: role || "customer",
    status: 1,
    createdAt: new Date().toISOString().split("T")[0],
  };
  users.push(newUser);

  const token = jwt.sign({ userId: newUser.id, username: newUser.username, role: newUser.role }, JWT_SECRET, { expiresIn: JWT_EXPIRATION });
  const { password: _, ...userData } = newUser;

  res.json({ code: 200, message: "注册成功", data: { token, user: { ...userData, token, createdAt: newUser.createdAt } } });
});

// ============================================================
// 门店 API
// ============================================================

// GET /api/stores
app.get("/api/stores", (req, res) => {
  const { page = 1, pageSize = 10, keyword, sort = "rating" } = req.query;
  let list = [...stores];

  if (keyword) list = list.filter((s) => s.name.includes(keyword));
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  else if (sort === "distance") list.sort((a, b) => a.distance - b.distance);
  else if (sort === "sales") list.sort((a, b) => b.monthlySales - a.monthlySales);

  const total = list.length;
  const p = parseInt(page), ps = parseInt(pageSize);
  const paged = list.slice((p - 1) * ps, p * ps);

  res.json({ code: 200, message: "success", data: { list: paged, pagination: { page: p, pageSize: ps, total } } });
});

// GET /api/stores/:id
app.get("/api/stores/:id", (req, res) => {
  const store = stores.find((s) => s.id === parseInt(req.params.id));
  if (!store) return res.json({ code: 404, message: "门店不存在", data: null });
  res.json({ code: 200, message: "success", data: store });
});

// POST /api/stores (商家)
app.post("/api/stores", authMiddleware, merchantOnly, (req, res) => {
  const newStore = { id: stores.length + 1, ...req.body, rating: 5, monthlySales: 0, status: "open", userId: req.user.userId };
  stores.push(newStore);
  res.json({ code: 200, message: "创建成功", data: newStore });
});

// PUT /api/stores/:id (商家)
app.put("/api/stores/:id", authMiddleware, merchantOnly, (req, res) => {
  const idx = stores.findIndex((s) => s.id === parseInt(req.params.id));
  if (idx === -1) return res.json({ code: 404, message: "门店不存在", data: null });
  stores[idx] = { ...stores[idx], ...req.body, id: stores[idx].id };
  res.json({ code: 200, message: "更新成功", data: stores[idx] });
});

// DELETE /api/stores/:id (商家)
app.delete("/api/stores/:id", authMiddleware, merchantOnly, (req, res) => {
  const idx = stores.findIndex((s) => s.id === parseInt(req.params.id));
  if (idx === -1) return res.json({ code: 404, message: "门店不存在", data: null });
  stores.splice(idx, 1);
  res.json({ code: 200, message: "删除成功", data: null });
});

// ============================================================
// 菜品 API
// ============================================================

// GET /api/dishes
app.get("/api/dishes", (req, res) => {
  const { storeId, categoryId, page = 1, pageSize = 20, keyword } = req.query;
  let list = [...dishes];

  if (storeId) list = list.filter((d) => d.storeId === parseInt(storeId));
  if (categoryId) list = list.filter((d) => d.categoryId === parseInt(categoryId));
  if (keyword) list = list.filter((d) => d.name.includes(keyword));

  const total = list.length;
  const p = parseInt(page), ps = parseInt(pageSize);
  const paged = list.slice((p - 1) * ps, p * ps);

  res.json({ code: 200, message: "success", data: { list: paged, pagination: { page: p, pageSize: ps, total } } });
});

// GET /api/dishes/:id
app.get("/api/dishes/:id", (req, res) => {
  const dish = dishes.find((d) => d.id === parseInt(req.params.id));
  if (!dish) return res.json({ code: 404, message: "菜品不存在", data: null });
  res.json({ code: 200, message: "success", data: dish });
});

// POST /api/dishes (商家)
app.post("/api/dishes", authMiddleware, merchantOnly, (req, res) => {
  const newDish = { id: dishes.length + 1, ...req.body, sales: 0, rating: 5, status: "on", isPopular: req.body.isPopular || 0, isNew: req.body.isNew || 0 };
  dishes.push(newDish);
  res.json({ code: 200, message: "添加成功", data: newDish });
});

// PUT /api/dishes/:id (商家)
app.put("/api/dishes/:id", authMiddleware, merchantOnly, (req, res) => {
  const idx = dishes.findIndex((d) => d.id === parseInt(req.params.id));
  if (idx === -1) return res.json({ code: 404, message: "菜品不存在", data: null });
  dishes[idx] = { ...dishes[idx], ...req.body, id: dishes[idx].id };
  res.json({ code: 200, message: "更新成功", data: dishes[idx] });
});

// DELETE /api/dishes/:id (商家)
app.delete("/api/dishes/:id", authMiddleware, merchantOnly, (req, res) => {
  const idx = dishes.findIndex((d) => d.id === parseInt(req.params.id));
  if (idx === -1) return res.json({ code: 404, message: "菜品不存在", data: null });
  dishes.splice(idx, 1);
  res.json({ code: 200, message: "删除成功", data: null });
});

// ============================================================
// 订单 API
// ============================================================

// POST /api/orders
app.post("/api/orders", authMiddleware, (req, res) => {
  const { storeId, items: reqItems, deliveryAddress, contactPhone, note } = req.body;
  const store = stores.find((s) => s.id === parseInt(storeId));
  if (!store) return res.json({ code: 404, message: "门店不存在", data: null });

  let totalAmount = 0;
  const items = reqItems.map((item) => {
    const dish = dishes.find((d) => d.id === parseInt(item.dishId));
    if (!dish) throw new Error("菜品不存在");
    totalAmount += dish.price * item.quantity;
    return { dishId: dish.id, dishName: dish.name, dishImage: dish.image, price: dish.price, quantity: item.quantity };
  });

  const deliveryFee = store.deliveryFee || 5;
  const discount = totalAmount > 50 ? 8 : 0;
  const finalAmount = totalAmount + deliveryFee - discount;

  const orderId = orderIdCounter++;
  const order = {
    id: orderId, userId: req.user.userId, storeId: parseInt(storeId), storeName: store.name,
    totalAmount, deliveryFee, discount, finalAmount,
    status: "pending", paymentStatus: "unpaid",
    deliveryAddress, contactPhone, note: note || "",
    riderName: null, riderPhone: null,
    createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
  };

  orders.push(order);
  items.forEach((item) => orderItems.push({ orderId, ...item }));

  res.json({ code: 200, message: "下单成功", data: { ...order, items } });
});

// GET /api/orders
app.get("/api/orders", authMiddleware, (req, res) => {
  const { status, page = 1, pageSize = 10 } = req.query;
  let list = [...orders];

  if (status) list = list.filter((o) => o.status === status);

  const total = list.length;
  const p = parseInt(page), ps = parseInt(pageSize);
  const paged = list.slice((p - 1) * ps, p * ps).map((o) => ({
    ...o,
    items: orderItems.filter((oi) => oi.orderId === o.id),
  }));

  res.json({ code: 200, message: "success", data: { list: paged, pagination: { page: p, pageSize: ps, total } } });
});

// PUT /api/orders/:id/status
app.put("/api/orders/:id/status", authMiddleware, merchantOnly, (req, res) => {
  const order = orders.find((o) => o.id === parseInt(req.params.id));
  if (!order) return res.json({ code: 404, message: "订单不存在", data: null });
  order.status = req.body.status;
  order.updatedAt = new Date().toISOString();
  res.json({ code: 200, message: "状态更新成功", data: order });
});

// POST /api/orders/:id/assign-rider
app.post("/api/orders/:id/assign-rider", authMiddleware, merchantOnly, (req, res) => {
  const order = orders.find((o) => o.id === parseInt(req.params.id));
  if (!order) return res.json({ code: 404, message: "订单不存在", data: null });

  const rider = riders.find((r) => r.id === parseInt(req.body.riderId));
  if (!rider) return res.json({ code: 404, message: "配送员不存在", data: null });

  order.riderId = rider.id;
  order.riderName = rider.name;
  order.riderPhone = rider.phone;
  order.status = "delivering";
  rider.currentOrders += 1;
  if (rider.currentOrders > 0) rider.status = "busy";

  res.json({ code: 200, message: "分配成功", data: null });
});

// ============================================================
// 支付 API
// ============================================================

// POST /api/payment/pay
app.post("/api/payment/pay", authMiddleware, (req, res) => {
  const { orderId } = req.body;
  const order = orders.find((o) => o.id === parseInt(orderId));
  if (!order) return res.json({ code: 404, message: "订单不存在", data: null });

  // 模拟支付延迟
  setTimeout(() => {
    order.status = "accepted";
    order.paymentStatus = "paid";
    order.paidAt = new Date().toISOString();

    // 更新菜品销量
    const items = orderItems.filter((oi) => oi.orderId === order.id);
    items.forEach((item) => {
      const dish = dishes.find((d) => d.id === item.dishId);
      if (dish) dish.sales += item.quantity;
    });

    res.json({ code: 200, message: "支付成功", data: { paid: true } });
  }, 800);
});

// ============================================================
// 配送 API
// ============================================================

// GET /api/riders
app.get("/api/riders", authMiddleware, (req, res) => {
  res.json({ code: 200, message: "success", data: riders });
});

// ============================================================
// Dashboard API
// ============================================================

// GET /api/dashboard/stats
app.get("/api/dashboard/stats", authMiddleware, (req, res) => {
  const today = new Date().toISOString().split("T")[0];
  const todayOrders = orders.filter((o) => o.createdAt.startsWith(today));
  const todayRevenue = todayOrders.reduce((sum, o) => o.paymentStatus === "paid" ? sum + o.finalAmount : sum, 0);

  const popularDishes = [...dishes].sort((a, b) => b.sales - a.sales).slice(0, 5).map((d) => ({ name: d.name, sales: d.sales }));

  const weekdays = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
  const revenueChart = weekdays.map((date, i) => ({ date, amount: 3000 + Math.floor(Math.random() * 6000) }));
  const orderChart = weekdays.map((date, i) => ({ date, count: 50 + Math.floor(Math.random() * 80) }));

  res.json({
    code: 200, message: "success",
    data: {
      todayOrders: todayOrders.length,
      todayRevenue,
      totalDishes: dishes.length,
      totalStores: stores.length,
      activeUsers: users.length,
      orderGrowth: 12.5,
      revenueGrowth: 8.3,
      popularDishes,
      revenueChart,
      orderChart,
    },
  });
});

// ============================================================
// 文件上传 API
// ============================================================

// POST /api/upload/image
app.post("/api/upload/image", upload.single("file"), (req, res) => {
  if (!req.file) return res.json({ code: 400, message: "文件为空", data: null });
  const url = "/uploads/" + req.file.filename;
  res.json({ code: 200, message: "上传成功", data: { url } });
});

// ============================================================
// 启动服务器
// ============================================================
app.listen(PORT, () => {
  console.log(`\n  🍜 FoodFlow Mock API Server`);
  console.log(`  ┌─────────────────────────────────────┐`);
  console.log(`  │  Running at: http://localhost:${PORT}    │`);
  console.log(`  │  API Base:   http://localhost:${PORT}/api │`);
  console.log(`  │  Test Users: 美食家小王 / 川味轩老板        │`);
  console.log(`  │  Password:   123456                 │`);
  console.log(`  └─────────────────────────────────────┘\n`);
});
