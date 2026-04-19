-- 股票交易分析系统数据库

CREATE DATABASE IF NOT EXISTS stock_king DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE stock_king;

-- 持仓表
CREATE TABLE IF NOT EXISTS position (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键',
    stock_code VARCHAR(20) NOT NULL COMMENT '股票代码',
    stock_name VARCHAR(100) COMMENT '股票名称',
    quantity INT NOT NULL COMMENT '持股数量',
    cost_price DECIMAL(10,2) COMMENT '成本价',
    current_price DECIMAL(10,2) COMMENT '当前价',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_stock_code (stock_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='持仓表';

-- 历史交易记录
CREATE TABLE IF NOT EXISTS trade_record (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键',
    trade_date DATE NOT NULL COMMENT '交易日期',
    stock_code VARCHAR(20) NOT NULL COMMENT '股票代码',
    stock_name VARCHAR(100) COMMENT '股票名称',
    direction VARCHAR(10) NOT NULL COMMENT '买卖方向 BUY/SELL',
    quantity INT NOT NULL COMMENT '数量',
    price DECIMAL(10,2) NOT NULL COMMENT '价格',
    amount DECIMAL(12,2) COMMENT '成交金额',
    fee DECIMAL(10,2) DEFAULT 0 COMMENT '手续费',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    INDEX idx_stock_code (stock_code),
    INDEX idx_trade_date (trade_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='历史交易记录';

-- 交易军规
CREATE TABLE IF NOT EXISTS trade_rule (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键',
    rule_name VARCHAR(100) NOT NULL COMMENT '规则名称',
    title VARCHAR(255) COMMENT '规则标题',
    category VARCHAR(50) COMMENT '规则分类',
    rule_type VARCHAR(50) NOT NULL COMMENT '规则类型 TECHNICAL/FUNDAMENTAL/RISK/POSITION',
    rule_expression VARCHAR(500) COMMENT '规则表达式JSON',
    description VARCHAR(500) COMMENT '规则描述',
    weight INT DEFAULT 1 COMMENT '权重',
    enabled TINYINT DEFAULT 1 COMMENT '是否启用 0禁用 1启用',
    status VARCHAR(20) DEFAULT 'active' COMMENT '状态 active/inactive',
    violations INT DEFAULT 0 COMMENT '违规次数',
    last_violated DATE COMMENT '最后违规日期',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_rule_type (rule_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='交易军规';

-- 账户信息
CREATE TABLE IF NOT EXISTS account (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    total_capital DECIMAL(18, 2) NOT NULL DEFAULT 100000 COMMENT '总资金',
    available_capital DECIMAL(18, 2) NOT NULL DEFAULT 100000 COMMENT '可用资金',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='账户信息';

-- 净值曲线
CREATE TABLE IF NOT EXISTS equity_curve (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    record_date DATE NOT NULL COMMENT '记录日期',
    equity_value DECIMAL(18, 2) NOT NULL COMMENT '净值',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    INDEX idx_record_date (record_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='净值曲线';

-- 回测结果
CREATE TABLE IF NOT EXISTS backtest_result (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL COMMENT '回测名称',
    strategy VARCHAR(100) NOT NULL COMMENT '策略名称',
    initial_capital DECIMAL(18, 2) NOT NULL COMMENT '初始资金',
    benchmark VARCHAR(50) COMMENT '基准',
    start_date DATE NOT NULL COMMENT '开始日期',
    end_date DATE NOT NULL COMMENT '结束日期',
    params_json TEXT COMMENT '参数JSON',
    equity_curve_json TEXT COMMENT '权益曲线JSON',
    metrics_json TEXT COMMENT '指标JSON',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    INDEX idx_strategy (strategy),
    INDEX idx_start_date (start_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='回测结果';

-- 历史行情
CREATE TABLE IF NOT EXISTS market_data (
    id BIGINT PRIMARY KEY AUTO_INCREMENT COMMENT '主键',
    stock_code VARCHAR(20) NOT NULL COMMENT '股票代码',
    trade_date DATE NOT NULL COMMENT '交易日期',
    open_price DECIMAL(10,2) COMMENT '开盘价',
    high_price DECIMAL(10,2) COMMENT '最高价',
    low_price DECIMAL(10,2) COMMENT '最低价',
    close_price DECIMAL(10,2) COMMENT '收盘价',
    volume BIGINT COMMENT '成交量',
    amount DECIMAL(15,2) COMMENT '成交额',
    change_percent DECIMAL(10,4) COMMENT '涨跌幅',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    UNIQUE KEY uk_stock_date (stock_code, trade_date),
    INDEX idx_stock_code (stock_code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='历史行情';