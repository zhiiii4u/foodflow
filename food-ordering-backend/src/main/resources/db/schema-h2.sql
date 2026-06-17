-- ============================================================
-- H2 建表脚本 (MySQL 兼容模式)
-- ============================================================
CREATE TABLE IF NOT EXISTS `user` (
    id            BIGINT AUTO_INCREMENT PRIMARY KEY,
    username      VARCHAR(50)   NOT NULL,
    password      VARCHAR(255)  NOT NULL,
    phone         VARCHAR(20),
    avatar        VARCHAR(500)  DEFAULT '',
    role          VARCHAR(20)   NOT NULL DEFAULT 'customer',
    status        TINYINT       NOT NULL DEFAULT 1,
    created_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at    TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted       TINYINT       NOT NULL DEFAULT 0,
    UNIQUE (username)
);

CREATE TABLE IF NOT EXISTS store (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(100)  NOT NULL,
    description     VARCHAR(500)  DEFAULT '',
    cover_image     VARCHAR(500)  DEFAULT '',
    logo            VARCHAR(500)  DEFAULT '',
    rating          DECIMAL(2,1)  NOT NULL DEFAULT 5.0,
    distance        INT           NOT NULL DEFAULT 0,
    delivery_time   VARCHAR(50)   DEFAULT '30分钟',
    min_order       DECIMAL(10,2) NOT NULL DEFAULT 20.00,
    delivery_fee    DECIMAL(10,2) NOT NULL DEFAULT 5.00,
    address         VARCHAR(255)  DEFAULT '',
    phone           VARCHAR(20)   DEFAULT '',
    status          VARCHAR(20)   NOT NULL DEFAULT 'open',
    monthly_sales   INT           NOT NULL DEFAULT 0,
    tags            VARCHAR(500)  DEFAULT '',
    categories      VARCHAR(500)  DEFAULT '',
    user_id         BIGINT,
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted         TINYINT       NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS dish (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    store_id        BIGINT        NOT NULL,
    category_id     BIGINT,
    category_name   VARCHAR(50)   DEFAULT '',
    name            VARCHAR(100)  NOT NULL,
    description     VARCHAR(500)  DEFAULT '',
    image           VARCHAR(500)  DEFAULT '',
    price           DECIMAL(10,2) NOT NULL,
    original_price  DECIMAL(10,2),
    sales           INT           NOT NULL DEFAULT 0,
    rating          DECIMAL(2,1)  NOT NULL DEFAULT 5.0,
    status          VARCHAR(10)   NOT NULL DEFAULT 'on',
    tags            VARCHAR(300)  DEFAULT '',
    is_popular      TINYINT       NOT NULL DEFAULT 0,
    is_new          TINYINT       NOT NULL DEFAULT 0,
    sort            INT           NOT NULL DEFAULT 0,
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted         TINYINT       NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS `order` (
    id                BIGINT PRIMARY KEY,
    user_id           BIGINT        NOT NULL,
    store_id          BIGINT        NOT NULL,
    store_name        VARCHAR(100)  DEFAULT '',
    total_amount      DECIMAL(10,2) NOT NULL,
    delivery_fee      DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    discount          DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    final_amount      DECIMAL(10,2) NOT NULL,
    status            VARCHAR(20)   NOT NULL DEFAULT 'pending',
    payment_status    VARCHAR(20)   NOT NULL DEFAULT 'unpaid',
    delivery_address  VARCHAR(255)  NOT NULL,
    contact_phone     VARCHAR(20)   NOT NULL,
    note              VARCHAR(300)  DEFAULT '',
    rider_id          BIGINT,
    rider_name        VARCHAR(50),
    rider_phone       VARCHAR(20),
    paid_at           TIMESTAMP,
    created_at        TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at        TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted           TINYINT       NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS order_item (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_id    BIGINT        NOT NULL,
    dish_id     BIGINT        NOT NULL,
    dish_name   VARCHAR(100)  NOT NULL,
    dish_image  VARCHAR(500)  DEFAULT '',
    price       DECIMAL(10,2) NOT NULL,
    quantity    INT           NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS rider (
    id              BIGINT AUTO_INCREMENT PRIMARY KEY,
    name            VARCHAR(50)   NOT NULL,
    phone           VARCHAR(20)   NOT NULL,
    avatar          VARCHAR(500)  DEFAULT '',
    status          VARCHAR(20)   NOT NULL DEFAULT 'available',
    current_orders  INT           NOT NULL DEFAULT 0,
    rating          DECIMAL(2,1)  NOT NULL DEFAULT 5.0,
    created_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at      TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    deleted         TINYINT       NOT NULL DEFAULT 0
);
