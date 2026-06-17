-- ============================================================
-- FoodFlow 数据库初始化脚本
-- MySQL 8.0+
-- ============================================================

CREATE DATABASE IF NOT EXISTS foodflow
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE foodflow;

-- ============================================================
-- 1. 用户表
-- ============================================================
DROP TABLE IF EXISTS `order_item`;
DROP TABLE IF EXISTS `order`;
DROP TABLE IF EXISTS `dish`;
DROP TABLE IF EXISTS `dish_category`;
DROP TABLE IF EXISTS `store`;
DROP TABLE IF EXISTS `rider`;
DROP TABLE IF EXISTS `user`;

CREATE TABLE `user` (
    `id`            BIGINT          NOT NULL AUTO_INCREMENT  COMMENT '用户ID',
    `username`      VARCHAR(50)     NOT NULL                 COMMENT '用户名',
    `password`      VARCHAR(255)    NOT NULL                 COMMENT '密码（BCrypt加密）',
    `phone`         VARCHAR(20)     DEFAULT NULL             COMMENT '手机号',
    `avatar`        VARCHAR(500)    DEFAULT ''               COMMENT '头像URL',
    `role`          VARCHAR(20)     NOT NULL DEFAULT 'customer' COMMENT '角色：customer-普通用户, merchant-商家',
    `status`        TINYINT         NOT NULL DEFAULT 1       COMMENT '状态：1-正常, 0-禁用',
    `created_at`    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    `updated_at`    DATETIME        NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    `deleted`       TINYINT         NOT NULL DEFAULT 0       COMMENT '逻辑删除：1-已删除, 0-未删除',
    PRIMARY KEY (`id`),
    UNIQUE KEY `uk_username` (`username`),
    KEY `idx_role` (`role`),
    KEY `idx_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- ============================================================
-- 2. 门店表
-- ============================================================
CREATE TABLE `store` (
    `id`              BIGINT        NOT NULL AUTO_INCREMENT  COMMENT '门店ID',
    `name`            VARCHAR(100)  NOT NULL                 COMMENT '门店名称',
    `description`     VARCHAR(500)  DEFAULT ''               COMMENT '门店描述',
    `cover_image`     VARCHAR(500)  DEFAULT ''               COMMENT '封面图URL',
    `logo`            VARCHAR(500)  DEFAULT ''               COMMENT 'Logo URL',
    `rating`          DECIMAL(2,1)  NOT NULL DEFAULT 5.0    COMMENT '评分',
    `distance`        INT           NOT NULL DEFAULT 0       COMMENT '距离（米）',
    `delivery_time`   VARCHAR(50)   DEFAULT '30分钟'         COMMENT '配送时间',
    `min_order`       DECIMAL(10,2) NOT NULL DEFAULT 20.00   COMMENT '起送价',
    `delivery_fee`    DECIMAL(10,2) NOT NULL DEFAULT 5.00    COMMENT '配送费',
    `address`         VARCHAR(255)  DEFAULT ''               COMMENT '地址',
    `phone`           VARCHAR(20)   DEFAULT ''               COMMENT '联系电话',
    `status`          VARCHAR(20)   NOT NULL DEFAULT 'open'  COMMENT '状态：open-营业, closed-关店, busy-繁忙',
    `monthly_sales`   INT           NOT NULL DEFAULT 0       COMMENT '月销量',
    `tags`            VARCHAR(500)  DEFAULT ''               COMMENT '标签（逗号分隔）',
    `categories`      VARCHAR(500)  DEFAULT ''               COMMENT '菜品分类（逗号分隔）',
    `user_id`         BIGINT        DEFAULT NULL             COMMENT '所属商家用户ID',
    `created_at`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted`         TINYINT       NOT NULL DEFAULT 0,
    PRIMARY KEY (`id`),
    KEY `idx_status` (`status`),
    KEY `idx_rating` (`rating`),
    KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='门店表';

-- ============================================================
-- 3. 菜品分类表
-- ============================================================
CREATE TABLE `dish_category` (
    `id`        BIGINT        NOT NULL AUTO_INCREMENT  COMMENT '分类ID',
    `store_id`  BIGINT        NOT NULL                 COMMENT '所属门店ID',
    `name`      VARCHAR(50)   NOT NULL                 COMMENT '分类名称',
    `sort`      INT           NOT NULL DEFAULT 0       COMMENT '排序',
    `created_at` DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `deleted`   TINYINT       NOT NULL DEFAULT 0,
    PRIMARY KEY (`id`),
    KEY `idx_store_id` (`store_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='菜品分类表';

-- ============================================================
-- 4. 菜品表
-- ============================================================
CREATE TABLE `dish` (
    `id`              BIGINT        NOT NULL AUTO_INCREMENT  COMMENT '菜品ID',
    `store_id`        BIGINT        NOT NULL                 COMMENT '所属门店ID',
    `category_id`     BIGINT        DEFAULT NULL             COMMENT '所属分类ID',
    `category_name`   VARCHAR(50)   DEFAULT ''               COMMENT '分类名称（冗余字段）',
    `name`            VARCHAR(100)  NOT NULL                 COMMENT '菜品名称',
    `description`     VARCHAR(500)  DEFAULT ''               COMMENT '菜品描述',
    `image`           VARCHAR(500)  DEFAULT ''               COMMENT '菜品图片URL',
    `price`           DECIMAL(10,2) NOT NULL                 COMMENT '价格',
    `original_price`  DECIMAL(10,2) DEFAULT NULL             COMMENT '原价',
    `sales`           INT           NOT NULL DEFAULT 0       COMMENT '销量',
    `rating`          DECIMAL(2,1)  NOT NULL DEFAULT 5.0    COMMENT '评分',
    `status`          VARCHAR(10)   NOT NULL DEFAULT 'on'    COMMENT '状态：on-上架, off-下架',
    `tags`            VARCHAR(300)  DEFAULT ''               COMMENT '标签（逗号分隔）',
    `is_popular`      TINYINT       NOT NULL DEFAULT 0       COMMENT '是否热门：1-是, 0-否',
    `is_new`          TINYINT       NOT NULL DEFAULT 0       COMMENT '是否新品：1-是, 0-否',
    `sort`            INT           NOT NULL DEFAULT 0       COMMENT '排序',
    `created_at`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted`         TINYINT       NOT NULL DEFAULT 0,
    PRIMARY KEY (`id`),
    KEY `idx_store_id` (`store_id`),
    KEY `idx_category_id` (`category_id`),
    KEY `idx_status` (`status`),
    KEY `idx_popular` (`is_popular`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='菜品表';

-- ============================================================
-- 5. 订单表
-- ============================================================
CREATE TABLE `order` (
    `id`                BIGINT        NOT NULL                COMMENT '订单ID（使用雪花ID）',
    `user_id`           BIGINT        NOT NULL                COMMENT '下单用户ID',
    `store_id`          BIGINT        NOT NULL                COMMENT '门店ID',
    `store_name`        VARCHAR(100)  DEFAULT ''              COMMENT '门店名称（冗余）',
    `total_amount`      DECIMAL(10,2) NOT NULL                COMMENT '商品总金额',
    `delivery_fee`      DECIMAL(10,2) NOT NULL DEFAULT 0.00   COMMENT '配送费',
    `discount`          DECIMAL(10,2) NOT NULL DEFAULT 0.00   COMMENT '优惠金额',
    `final_amount`      DECIMAL(10,2) NOT NULL                COMMENT '实付金额',
    `status`            VARCHAR(20)   NOT NULL DEFAULT 'pending' COMMENT '订单状态',
    `payment_status`    VARCHAR(20)   NOT NULL DEFAULT 'unpaid'  COMMENT '支付状态',
    `delivery_address`  VARCHAR(255)  NOT NULL                COMMENT '配送地址',
    `contact_phone`     VARCHAR(20)   NOT NULL                COMMENT '联系电话',
    `note`              VARCHAR(300)  DEFAULT ''              COMMENT '备注',
    `rider_id`          BIGINT        DEFAULT NULL            COMMENT '配送员ID',
    `rider_name`        VARCHAR(50)   DEFAULT NULL            COMMENT '配送员名称',
    `rider_phone`       VARCHAR(20)   DEFAULT NULL            COMMENT '配送员电话',
    `paid_at`           DATETIME      DEFAULT NULL            COMMENT '支付时间',
    `created_at`        DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`        DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted`           TINYINT       NOT NULL DEFAULT 0,
    PRIMARY KEY (`id`),
    KEY `idx_user_id` (`user_id`),
    KEY `idx_store_id` (`store_id`),
    KEY `idx_status` (`status`),
    KEY `idx_rider_id` (`rider_id`),
    KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='订单表';

-- ============================================================
-- 6. 订单明细表
-- ============================================================
CREATE TABLE `order_item` (
    `id`          BIGINT        NOT NULL AUTO_INCREMENT  COMMENT '明细ID',
    `order_id`    BIGINT        NOT NULL                 COMMENT '订单ID',
    `dish_id`     BIGINT        NOT NULL                 COMMENT '菜品ID',
    `dish_name`   VARCHAR(100)  NOT NULL                 COMMENT '菜品名称（冗余）',
    `dish_image`  VARCHAR(500)  DEFAULT ''               COMMENT '菜品图片（冗余）',
    `price`       DECIMAL(10,2) NOT NULL                 COMMENT '下单时单价',
    `quantity`    INT           NOT NULL DEFAULT 1       COMMENT '数量',
    PRIMARY KEY (`id`),
    KEY `idx_order_id` (`order_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='订单明细表';

-- ============================================================
-- 7. 配送员表
-- ============================================================
CREATE TABLE `rider` (
    `id`              BIGINT        NOT NULL AUTO_INCREMENT  COMMENT '配送员ID',
    `name`            VARCHAR(50)   NOT NULL                 COMMENT '姓名',
    `phone`           VARCHAR(20)   NOT NULL                 COMMENT '联系电话',
    `avatar`          VARCHAR(500)  DEFAULT ''               COMMENT '头像',
    `status`          VARCHAR(20)   NOT NULL DEFAULT 'available' COMMENT '状态：available-空闲, busy-忙碌, offline-离线',
    `current_orders`  INT           NOT NULL DEFAULT 0       COMMENT '当前配送订单数',
    `rating`          DECIMAL(2,1)  NOT NULL DEFAULT 5.0    COMMENT '评分',
    `created_at`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `updated_at`      DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    `deleted`         TINYINT       NOT NULL DEFAULT 0,
    PRIMARY KEY (`id`),
    KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='配送员表';

-- ============================================================
-- 初始数据
-- ============================================================

-- 用户（密码均为 123456，BCrypt 加密后的值）
INSERT INTO `user` (`username`, `password`, `phone`, `role`, `status`) VALUES
('美食家小王', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5Eh', '13800001111', 'customer', 1),
('川味轩老板', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iAt6Z5Eh', '13800002222', 'merchant', 1);

-- 门店
INSERT INTO `store` (`id`, `name`, `description`, `cover_image`, `rating`, `distance`, `delivery_time`, `min_order`, `delivery_fee`, `address`, `phone`, `status`, `monthly_sales`, `tags`, `categories`, `user_id`) VALUES
(1, '川味轩', '正宗川菜，麻辣鲜香，传承三代人的老味道。每日新鲜食材，品质保证。', 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&q=80', 4.8, 350, '25-35分钟', 20.00, 5.00, '成都市锦江区春熙路88号', '028-88888888', 'open', 3280, '川菜,辣味,老字号', '热门推荐,经典川菜,小吃凉菜,汤品主食', 2),
(2, '粤点居', '精致粤式点心，现点现蒸，传承广式茶楼文化。', 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', 4.7, 520, '30-40分钟', 25.00, 3.00, '广州市天河区体育西路12号', '020-66666666', 'open', 2560, '粤菜,点心,茶楼', '招牌点心,蒸品,煎炸,甜品', 2),
(3, '深夜食堂', '日式居酒屋风格，拉面、烤串、清酒，治愈你的夜晚。', 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80', 4.6, 1200, '35-45分钟', 30.00, 8.00, '上海市静安区南京西路1688号', '021-55555555', 'open', 1890, '日料,拉面,深夜', '拉面,烤物,小食,饮品', 2),
(4, '轻食主义', '健康轻食，沙拉、谷物碗、鲜榨果汁，你的身体会感谢你。', 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80', 4.5, 800, '20-30分钟', 15.00, 0.00, '北京市朝阳区三里屯太古里', '010-33333333', 'busy', 1420, '轻食,健康,沙拉', '沙拉,谷物碗,果汁,三明治', 2),
(5, '蜀九香火锅', '九宫格老火锅，牛油锅底现炒，鲜毛肚每日空运。', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', 4.9, 650, '30-40分钟', 50.00, 10.00, '重庆市渝中区解放碑步行街', '023-77777777', 'open', 4150, '火锅,川渝,人气', '锅底,荤菜,素菜,小吃', 2),
(6, '和风寿司', '新鲜刺身与手握寿司，每日日本空运海鲜，Omakase级体验。', 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=800&q=80', 4.8, 1500, '35-50分钟', 40.00, 12.00, '深圳市南山区科技园路1号', '0755-99999999', 'open', 2200, '日料,寿司,新鲜', '刺身,寿司,卷物,前菜', 2);

-- 配送员
INSERT INTO `rider` (`name`, `phone`, `status`, `current_orders`, `rating`) VALUES
('张师傅', '13900000001', 'busy', 3, 4.9),
('李师傅', '13900000002', 'busy', 1, 4.7),
('王师傅', '13900000003', 'available', 0, 4.8),
('赵师傅', '13900000004', 'available', 0, 4.5),
('刘师傅', '13900000005', 'offline', 0, 4.6);

-- 菜品（部分示例，前端 mock 有 24 道菜）
INSERT INTO `dish` (`store_id`, `category_name`, `name`, `description`, `image`, `price`, `original_price`, `sales`, `rating`, `status`, `tags`, `is_popular`, `is_new`) VALUES
(1, '热门推荐', '麻婆豆腐', '嫩豆腐配牛肉末，麻辣鲜香，下饭神器', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', 28.00, 35.00, 1520, 4.8, 'on', '辣,招牌', 1, 0),
(1, '热门推荐', '水煮牛肉', '精选牛里脊，刀口辣椒现泼，嫩滑过瘾', 'https://images.unsplash.com/photo-1542367592-8849eb950fd8?w=400&q=80', 58.00, 68.00, 980, 4.9, 'on', '辣,招牌', 1, 0),
(1, '经典川菜', '宫保鸡丁', '花生与鸡丁的经典组合，荔枝味型', 'https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&q=80', 32.00, NULL, 780, 4.7, 'on', '经典', 0, 0),
(1, '经典川菜', '回锅肉', '二刀肉配蒜苗，灯盏窝卷起，肥而不腻', 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&q=80', 36.00, NULL, 650, 4.6, 'on', '经典', 0, 0),
(1, '小吃凉菜', '红油抄手', '手工包制，红油浇汁，一口一个', 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=400&q=80', 18.00, NULL, 420, 4.5, 'on', '小吃', 0, 1),
(1, '汤品主食', '酸辣粉', '红薯粉配酸辣汤底，开胃解腻', 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80', 15.00, NULL, 890, 4.6, 'on', '主食', 1, 0),
(2, '招牌点心', '虾饺皇', '薄皮大虾，每只3只鲜虾仁，晶莹剔透', 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=400&q=80', 32.00, NULL, 2100, 4.9, 'on', '招牌', 1, 0),
(2, '招牌点心', '流沙包', '咸蛋黄流心，一口爆浆，甜咸交融', 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80', 22.00, NULL, 1800, 4.8, 'on', '招牌', 1, 0),
(2, '蒸品', '豉汁蒸排骨', '精选肋排，豉汁入味，软烂脱骨', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', 28.00, NULL, 560, 4.6, 'on', '', 0, 0),
(2, '蒸品', '凤爪', '酱汁浓郁，软糯Q弹，一吮脱骨', 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&q=80', 25.00, NULL, 720, 4.7, 'on', '人气', 0, 0),
(2, '甜品', '杨枝甘露', '芒果+西柚+西米，港式经典甜品', 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80', 18.00, NULL, 340, 4.5, 'on', '甜品', 0, 1),
(3, '拉面', '豚骨拉面', '36小时熬制豚骨汤底，溏心蛋+叉烧', 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80', 42.00, NULL, 1600, 4.9, 'on', '招牌', 1, 0),
(3, '拉面', '味增拉面', '北海道风味味增汤底，浓郁不腻', 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?w=400&q=80', 38.00, NULL, 820, 4.7, 'on', '', 0, 0),
(3, '烤物', '烤鸡翅串', '照烧酱烤，外焦里嫩，3串起售', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', 15.00, NULL, 650, 4.5, 'on', '人气', 0, 0),
(4, '沙拉', '牛油果鸡肉沙拉', '新鲜牛油果+鸡胸肉+混合生菜+油醋汁', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&q=80', 38.00, NULL, 920, 4.6, 'on', '健康', 1, 0),
(4, '谷物碗', '三文鱼波奇碗', '挪威三文鱼+寿司饭+牛油果+海苔', 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80', 48.00, NULL, 560, 4.8, 'on', '人气', 1, 1),
(4, '果汁', '绿光森林', '菠菜+苹果+黄瓜+柠檬，排毒养颜', 'https://images.unsplash.com/photo-1622597467836-f3285f2131b8?w=400&q=80', 25.00, NULL, 320, 4.4, 'on', '', 0, 0),
(5, '锅底', '经典牛油九宫格', '现炒牛油锅底，花椒辣椒比例完美', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&q=80', 68.00, NULL, 2800, 4.9, 'on', '必点', 1, 0),
(5, '荤菜', '鲜毛肚', '每日空运鲜毛肚，七上八下15秒', 'https://images.unsplash.com/photo-1603073163308-9654c3fb70b5?w=400&q=80', 58.00, NULL, 3100, 4.9, 'on', '人气', 1, 0),
(5, '荤菜', '鲜鸭肠', '脆嫩爽口，涮8秒最佳', 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80', 32.00, NULL, 1800, 4.7, 'on', '', 0, 0),
(5, '小吃', '红糖糍粑', '外酥里糯，红糖浇汁，黄豆粉增香', 'https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=400&q=80', 18.00, NULL, 1200, 4.8, 'on', '甜品', 1, 0),
(6, '刺身', '三文鱼刺身', '挪威三文鱼，厚切8片，油脂丰富', 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80', 68.00, NULL, 980, 4.8, 'on', '鲜美', 1, 0),
(6, '寿司', '鳗鱼寿司', '蒲烧鳗鱼+寿司饭，2贯', 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80', 38.00, NULL, 720, 4.7, 'on', '', 0, 0),
(6, '卷物', '彩虹卷', '多种鱼生包裹，色彩缤纷，8切', 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&q=80', 58.00, NULL, 450, 4.6, 'on', '颜值', 0, 1);
