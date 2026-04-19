-- 股票交易分析系统数据库 (H2)

-- 持仓表
CREATE TABLE IF NOT EXISTS position (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    stock_code VARCHAR(20) NOT NULL,
    stock_name VARCHAR(100),
    quantity INT NOT NULL,
    cost_price DECIMAL(10,2),
    current_price DECIMAL(10,2),
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_position_stock_code ON position(stock_code);

-- 历史交易记录
CREATE TABLE IF NOT EXISTS trade_record (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    trade_date DATE NOT NULL,
    stock_code VARCHAR(20) NOT NULL,
    stock_name VARCHAR(100),
    direction VARCHAR(10) NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    amount DECIMAL(12,2),
    fee DECIMAL(10,2) DEFAULT 0,
    profit DECIMAL(12,2),
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_trade_stock_code ON trade_record(stock_code);
CREATE INDEX idx_trade_date ON trade_record(trade_date);

-- 交易军规
CREATE TABLE IF NOT EXISTS trade_rule (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    rule_name VARCHAR(100) NOT NULL,
    title VARCHAR(255),
    category VARCHAR(50),
    rule_type VARCHAR(50) NOT NULL,
    rule_expression VARCHAR(500),
    description VARCHAR(500),
    weight INT DEFAULT 1,
    enabled TINYINT DEFAULT 1,
    status TINYINT DEFAULT 1,
    violations INT DEFAULT 0,
    last_violated TIMESTAMP,
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    update_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_rule_type ON trade_rule(rule_type);

-- 历史行情
CREATE TABLE IF NOT EXISTS market_data (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    stock_code VARCHAR(20) NOT NULL,
    trade_date DATE NOT NULL,
    open_price DECIMAL(10,2),
    high_price DECIMAL(10,2),
    low_price DECIMAL(10,2),
    close_price DECIMAL(10,2),
    volume BIGINT,
    amount DECIMAL(15,2),
    change_percent DECIMAL(10,4),
    create_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (stock_code, trade_date)
);

CREATE INDEX idx_market_stock_code ON market_data(stock_code);