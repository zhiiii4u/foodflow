-- H2 初始数据
-- 密码 123456 的 BCrypt 加密值
INSERT INTO `user` (username, password, phone, role, status) VALUES
('美食家小王', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5Eh', '13800001111', 'customer', 1),
('川味轩老板', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5Eh', '13800002222', 'merchant', 1);

INSERT INTO store (id, name, description, cover_image, rating, distance, delivery_time, min_order, delivery_fee, address, phone, status, monthly_sales, tags, categories, user_id) VALUES
(1, '川味轩', '正宗川菜，麻辣鲜香', 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80', 4.8, 350, '25-35分钟', 20, 5, '成都市锦江区春熙路88号', '028-88888888', 'open', 3280, '川菜,辣味,老字号', '热门推荐,经典川菜,小吃凉菜,汤品主食', 2),
(2, '粤点居', '精致粤式点心', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', 4.7, 520, '30-40分钟', 25, 3, '广州市天河区体育西路12号', '020-66666666', 'open', 2560, '粤菜,点心,茶楼', '招牌点心,蒸品,煎炸,甜品', 2),
(3, '深夜食堂', '日式居酒屋风格', 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80', 4.6, 1200, '35-45分钟', 30, 8, '上海市静安区南京西路1688号', '021-55555555', 'open', 1890, '日料,拉面,深夜', '拉面,烤物,小食,饮品', 2),
(4, '轻食主义', '健康轻食', 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80', 4.5, 800, '20-30分钟', 15, 0, '北京市朝阳区三里屯太古里', '010-33333333', 'busy', 1420, '轻食,健康,沙拉', '沙拉,谷物碗,果汁,三明治', 2),
(5, '蜀九香火锅', '九宫格老火锅', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', 4.9, 650, '30-40分钟', 50, 10, '重庆市渝中区解放碑步行街', '023-77777777', 'open', 4150, '火锅,川渝,人气', '锅底,荤菜,素菜,小吃', 2),
(6, '和风寿司', '新鲜刺身与手握寿司', 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80', 4.8, 1500, '35-50分钟', 40, 12, '深圳市南山区科技园路1号', '0755-99999999', 'open', 2200, '日料,寿司,新鲜', '刺身,寿司,卷物,前菜', 2);

INSERT INTO rider (name, phone, status, current_orders, rating) VALUES
('张师傅', '13900000001', 'busy', 3, 4.9),
('李师傅', '13900000002', 'busy', 1, 4.7),
('王师傅', '13900000003', 'available', 0, 4.8),
('赵师傅', '13900000004', 'available', 0, 4.5),
('刘师傅', '13900000005', 'offline', 0, 4.6);

INSERT INTO dish (store_id, category_name, name, description, image, price, original_price, sales, rating, status, tags, is_popular, is_new) VALUES
(1, '热门推荐', '麻婆豆腐', '嫩豆腐配牛肉末，麻辣鲜香', 'https://images.unsplash.com/photo-1582453969567-4953ad527488?w=400&q=80', 28, 35, 1520, 4.8, 'on', '辣,招牌', 1, 0),
(1, '热门推荐', '水煮牛肉', '精选牛里脊，刀口辣椒现泼', 'https://images.unsplash.com/photo-1542367592-8849eb950fd8?w=400&q=80', 58, 68, 980, 4.9, 'on', '辣,招牌', 1, 0),
(1, '经典川菜', '宫保鸡丁', '花生与鸡丁的经典组合', 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&q=80', 32, NULL, 780, 4.7, 'on', '经典', 0, 0),
(1, '经典川菜', '回锅肉', '二刀肉配蒜苗，肥而不腻', 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&q=80', 36, NULL, 650, 4.6, 'on', '经典', 0, 0),
(1, '小吃凉菜', '红油抄手', '手工包制，红油浇汁', 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80', 18, NULL, 420, 4.5, 'on', '小吃', 0, 1),
(1, '汤品主食', '酸辣粉', '红薯粉配酸辣汤底', 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80', 15, NULL, 890, 4.6, 'on', '主食', 1, 0),
(2, '招牌点心', '虾饺皇', '薄皮大虾，每只3只鲜虾仁', 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80', 32, NULL, 2100, 4.9, 'on', '招牌', 1, 0),
(2, '招牌点心', '流沙包', '咸蛋黄流心，一口爆浆', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80', 22, NULL, 1800, 4.8, 'on', '招牌', 1, 0),
(2, '蒸品', '豉汁蒸排骨', '精选肋排，豉汁入味', 'https://images.unsplash.com/photo-1432139509613-5c4255a1d179?w=400&q=80', 28, NULL, 560, 4.6, 'on', '', 0, 0),
(2, '蒸品', '凤爪', '酱汁浓郁，软糯Q弹', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80', 25, NULL, 720, 4.7, 'on', '人气', 0, 0),
(2, '甜品', '杨枝甘露', '芒果+西柚+西米', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80', 18, NULL, 340, 4.5, 'on', '甜品', 0, 1),
(3, '拉面', '豚骨拉面', '36小时熬制豚骨汤底', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80', 42, NULL, 1600, 4.9, 'on', '招牌', 1, 0),
(3, '拉面', '味增拉面', '北海道风味味增汤底', 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=400&q=80', 38, NULL, 820, 4.7, 'on', '', 0, 0),
(3, '烤物', '烤鸡翅串', '照烧酱烤，外焦里嫩', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', 15, NULL, 650, 4.5, 'on', '人气', 0, 0),
(4, '沙拉', '牛油果鸡肉沙拉', '牛油果+鸡胸肉+混合生菜', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80', 38, NULL, 920, 4.6, 'on', '健康', 1, 0),
(4, '谷物碗', '三文鱼波奇碗', '挪威三文鱼+寿司饭+牛油果', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80', 48, NULL, 560, 4.8, 'on', '人气', 1, 1),
(4, '果汁', '绿光森林', '菠菜+苹果+黄瓜+柠檬', 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80', 25, NULL, 320, 4.4, 'on', '', 0, 0),
(5, '锅底', '经典牛油九宫格', '现炒牛油锅底，花椒辣椒比例完美', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', 68, NULL, 2800, 4.9, 'on', '必点', 1, 0),
(5, '荤菜', '鲜毛肚', '每日空运鲜毛肚', 'https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=400&q=80', 58, NULL, 3100, 4.9, 'on', '人气', 1, 0),
(5, '荤菜', '鲜鸭肠', '脆嫩爽口，涮8秒最佳', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', 32, NULL, 1800, 4.7, 'on', '', 0, 0),
(5, '小吃', '红糖糍粑', '外酥里糯，红糖浇汁', 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&q=80', 18, NULL, 1200, 4.8, 'on', '甜品', 1, 0),
(6, '刺身', '三文鱼刺身', '挪威三文鱼，厚切8片', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80', 68, NULL, 980, 4.8, 'on', '鲜美', 1, 0),
(6, '寿司', '鳗鱼寿司', '蒲烧鳗鱼+寿司饭', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80', 38, NULL, 720, 4.7, 'on', '', 0, 0),
(6, '卷物', '彩虹卷', '多种鱼生包裹，色彩缤纷', 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80', 58, NULL, 450, 4.6, 'on', '颜值', 0, 1);
