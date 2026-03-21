# 股票交易分析系统 - 设计文档

## 1. 项目概述

### 项目背景
开发一个全栈Web应用，用于股票持仓分析、历史交易分析、交易前置检查（AI辅助决策）、交易军规管理、历史行情导入。

### 技术栈
- 前端：React + Ant Design + React Query + Zustand
- 后端：SpringBoot (JeecgBoot脚手架)
- 数据库：MySQL
- Excel处理：EasyExcel

---

## 2. 功能模块设计

### 2.1 持仓分析模块
- **持仓列表**：展示当前持仓股票代码、股数、成本价、当前价、盈亏金额、盈亏比例
- **盈亏统计**：总盈亏、当日盈亏、持仓收益率
- **持仓分布图表**：按行业/板块/盈亏状态的分布饼图

### 2.2 历史交易模块
- **交易记录列表**：日期、股票代码、买卖方向、数量、价格、金额、手续费
- **筛选查询**：按日期范围、股票代码、买卖方向筛选
- **统计分析**：成功率统计、平均持仓天数、盈利/亏损交易占比

### 2.3 交易前置检查模块（核心）
- **输入**：股票代码/名称
- **数据源**：当天上传的历史行情Excel + 历史交易记录 + 交易军规配置
- **输出**：
  - 交易评级（★★★★★强烈推荐买入、★★★★建议买入、★★★谨慎操作、★★不建议买、★禁止买入）
  - 技术面分析结果（各指标检查项通过/不通过）
  - 基本面分析结果（各指标检查项通过/不通过）
  - 风险提示（根据规则动态生成）
  - 详细分析理由

### 2.4 交易军规模块
- **规则列表**：展示所有规则项及启用状态
- **规则配置**：
  - 技术面规则：均线多头排列、MACD金叉、成交量放大、布林线收口等
  - 基本面规则：PE范围、PB范围、净利润增长、ROE等
  - 仓位规则：单票仓位上限、总仓位控制
  - 风控规则：止损比例、止盈比例、连续亏损限制
- **规则管理**：新增、编辑、删除、启用/禁用

### 2.5 历史行情模块
- **Excel上传**：支持上传包含日期、开盘价、收盘价、最高价、最低价、成交量等字段的Excel
- **行情列表**：展示已导入的行情数据
- **数据管理**：删除、清空

---

## 3. 前端设计

### 3.1 页面路由
| 路径 | 页面 | 说明 |
|-----|------|-----|
| `/` | 仪表盘 | 系统概览、快捷入口 |
| `/positions` | 持仓分析 | 持仓列表、图表 |
| `/trades` | 历史交易 | 交易记录、统计 |
| `/trade-check` | 交易前置检查 | 核心功能页面 |
| `/rules` | 交易军规 | 规则配置 |
| `/market-data` | 历史行情 | 数据导入 |

### 3.2 组件设计
- **Layout组件**：左侧导航 + 顶部Header + 主内容区
- **PositionTable**：持仓数据表格（支持排序、筛选）
- **TradeTable**：交易记录表格
- **RuleEditor**：规则配置表单（支持动态添加规则项）
- **TradeCheckPanel**：交易检查结果展示（评级、详情）
- **ExcelUploader**：Excel文件上传组件

---

## 4. 后端架构

### 4.1 项目结构
```
stock-king/
├── stock-king-admin/     # Controller层
├── stock-king-biz/      # Service业务逻辑
├── stock-king-dal/      # 数据访问层
├── stock-king-common/   # 公共模块
└── stock-king-api/      # 接口定义
```

### 4.2 核心模块

| 模块 | 职责 | 主要类 |
|-----|------|--------|
| `position` | 持仓管理 | PositionController, PositionService |
| `trade` | 历史交易 | TradeController, TradeService |
| `check` | 交易检查 | CheckController, TradeCheckService, RuleEngine |
| `rule` | 交易军规 | RuleController, RuleService, RuleEntity |
| `market` | 历史行情 | MarketController, MarketDataService, ExcelParser |

### 4.3 数据库表设计

```sql
-- 持仓表
CREATE TABLE position (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    stock_code VARCHAR(20) NOT NULL,
    stock_name VARCHAR(100),
    quantity INT NOT NULL,
    cost_price DECIMAL(10,2),
    current_price DECIMAL(10,2),
    create_time DATETIME,
    update_time DATETIME
);

-- 历史交易记录
CREATE TABLE trade_record (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    trade_date DATE NOT NULL,
    stock_code VARCHAR(20) NOT NULL,
    stock_name VARCHAR(100),
    direction VARCHAR(10), -- BUY/SELL
    quantity INT,
    price DECIMAL(10,2),
    amount DECIMAL(12,2),
    fee DECIMAL(10,2),
    create_time DATETIME
);

-- 交易军规
CREATE TABLE trade_rule (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    rule_name VARCHAR(100) NOT NULL,
    rule_type VARCHAR(50), -- TECHNICAL/FUNDAMENTAL/RISK/POSITION
    rule_expression VARCHAR(500), -- 规则表达式JSON
    weight INT DEFAULT 1, -- 权重
    enabled BOOLEAN DEFAULT TRUE,
    create_time DATETIME,
    update_time DATETIME
);

-- 历史行情
CREATE TABLE market_data (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    stock_code VARCHAR(20) NOT NULL,
    trade_date DATE NOT NULL,
    open_price DECIMAL(10,2),
    high_price DECIMAL(10,2),
    low_price DECIMAL(10,2),
    close_price DECIMAL(10,2),
    volume BIGINT,
    amount DECIMAL(15,2),
    create_time DATETIME,
    UNIQUE KEY uk_stock_date (stock_code, trade_date)
);
```

### 4.4 核心API设计

| 接口 | 方法 | 说明 |
|-----|------|-----|
| `/api/position/upload` | POST | 持仓Excel导入 |
| `/api/position/list` | GET | 持仓列表查询 |
| `/api/trade/upload` | POST | 交易记录Excel导入 |
| `/api/trade/list` | GET | 交易记录列表查询 |
| `/api/market/upload` | POST | 历史行情Excel导入 |
| `/api/market/list` | GET | 行情数据查询 |
| `/api/rule/list` | GET | 交易军规列表 |
| `/api/rule/save` | POST | 保存规则 |
| `/api/check/analyze` | POST | 交易前置检查（核心） |

### 4.5 交易检查核心逻辑（RuleEngine）

```java
public class TradeRuleEngine {
    // 1. 加载启用的所有规则
    // 2. 解析规则表达式
    // 3. 对当前股票数据进行规则匹配
    // 4. 计算综合得分 = Σ(通过的规则得分 × 权重)
    // 5. 根据得分区间确定评级
    // 6. 收集不通过规则作为风险提示
}
```

---

## 5. 交易评级算法

| 综合得分 | 评级 | 建议 |
|---------|------|------|
| 90-100 | ★★★★★ | 强烈推荐买入 |
| 70-89 | ★★★★ | 建议买入 |
| 50-69 | ★★★ | 谨慎操作 |
| 30-49 | ★★ | 不建议买入 |
| 0-29 | ★ | 禁止买入 |

---

## 6. 验收标准

1. **持仓分析**：能正确导入Excel并展示持仓列表和统计图表
2. **历史交易**：能正确导入交易记录并支持筛选查询
3. **交易前置检查**：输入股票代码后能返回完整的分析结果和评级
4. **交易军规**：支持动态配置规则并立即生效
5. **历史行情**：能正确解析Excel并存储到数据库

---

## 7. 开发计划（分阶段）

### 阶段一：基础框架搭建
- 项目初始化（前端+后端）
- 数据库设计实现

### 阶段二：数据导入功能
- 持仓Excel导入
- 历史交易Excel导入
- 历史行情Excel导入

### 阶段三：数据展示功能
- 持仓分析页面
- 历史交易页面
- 历史行情页面

### 阶段四：交易军规配置
- 规则管理CRUD
- 规则启用/禁用

### 阶段五：交易前置检查（核心）
- RuleEngine实现
- 前端检查页面
- 评级算法

---

*文档版本：v1.0*
*创建日期：2026-03-21*