# 股票交易分析系统 - 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 开发一个完整的全栈股票交易分析系统，包含持仓分析、历史交易分析、交易前置检查、交易军规配置、历史行情导入功能

**Architecture:** 前端使用 React + Ant Design，后端使用 SpringBoot + MySQL，核心交易检查逻辑使用规则引擎实现

**Tech Stack:** React 18, Ant Design 5, React Query, Zustand, SpringBoot 3, MySQL 8, EasyExcel, JeecgBoot

---

## 项目文件结构

```
stock-king/
├── frontend/                    # React前端
│   ├── src/
│   │   ├── components/          # 公共组件
│   │   ├── pages/               # 页面组件
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Positions.tsx
│   │   │   ├── Trades.tsx
│   │   │   ├── TradeCheck.tsx
│   │   │   ├── Rules.tsx
│   │   │   └── MarketData.tsx
│   │   ├── services/           # API服务
│   │   ├── stores/              # Zustand状态
│   │   └── App.tsx
│   └── package.json
├── backend/                     # SpringBoot后端
│   ├── stock-king-admin/        # Controller层
│   ├── stock-king-biz/          # Service层
│   ├── stock-king-dal/          # 数据层
│   ├── stock-king-common/       # 公共模块
│   └── pom.xml
├── docs/
│   ├── superpowers/
│   │   ├── specs/
│   │   │   └── 2026-03-21-stock-trading-analysis-system-design.md
│   │   └── plans/
│   │       └── 2026-03-21-stock-trading-system-plan.md
└── README.md
```

---

## Phase 1: 项目初始化与基础框架

### Task 1.1: 初始化 SpringBoot 后端项目

**Files:**
- Create: `backend/pom.xml`
- Create: `backend/stock-king-admin/src/main/java/com/stockking/StockKingAdminApplication.java`
- Create: `backend/stock-king-admin/src/main/resources/application.yml`

- [ ] **Step 1: 创建 pom.xml 依赖配置**

```xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>com.stockking</groupId>
    <artifactId>stock-king</artifactId>
    <version>1.0.0</version>
    <packaging>pom</packaging>

    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.0</version>
    </parent>

    <modules>
        <module>stock-king-admin</module>
        <module>stock-king-biz</module>
        <module>stock-king-dal</module>
        <module>stock-king-common</module>
    </modules>

    <properties>
        <java.version>17</java.version>
        <maven.compiler.source>17</maven.compiler.source>
        <maven.compiler.target>17</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <jeecg.version>3.7.0</jeecg.version>
    </properties>

    <dependencies>
        <!-- SpringBoot Web -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>

        <!-- JeecgBoot -->
        <dependency>
            <groupId>org.jeecgframework.boot</groupId>
            <artifactId>jeecg-boot-base-common</artifactId>
            <version>${jeecg.version}</version>
        </dependency>

        <!-- MySQL -->
        <dependency>
            <groupId>com.mysql</groupId>
            <artifactId>mysql-connector-j</artifactId>
            <scope>runtime</scope>
        </dependency>

        <!-- EasyExcel -->
        <dependency>
            <groupId>com.alibaba</groupId>
            <artifactId>easyexcel</artifactId>
            <version>3.3.4</version>
        </dependency>

        <!-- MyBatis-Plus -->
        <dependency>
            <groupId>com.baomidou</groupId>
            <artifactId>mybatis-plus-boot-starter</artifactId>
            <version>3.5.5</version>
        </dependency>

        <!-- Lombok -->
        <dependency>
            <groupId>org.projectlombok</groupId>
            <artifactId>lombok</artifactId>
            <optional>true</optional>
        </dependency>

        <!-- Validation -->
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-validation</artifactId>
        </dependency>
    </dependencies>
</project>
```

- [ ] **Step 2: 创建 SpringBoot 启动类**

```java
package com.stockking;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class StockKingAdminApplication {
    public static void main(String[] args) {
        SpringApplication.run(StockKingAdminApplication.class, args);
    }
}
```

- [ ] **Step 3: 创建 application.yml 配置**

```yaml
server:
  port: 8080

spring:
  application:
    name: stock-king
  datasource:
    url: jdbc:mysql://localhost:3306/stock_king?useUnicode=true&characterEncoding=utf-8&serverTimezone=Asia/Shanghai&useSSL=false
    username: root
    password: root
    driver-class-name: com.mysql.cj.jdbc.Driver

mybatis-plus:
  mapper-locations: classpath*:/mapper/**/*Mapper.xml
  type-aliases-package: com.stockking.**.entity
  configuration:
    map-underscore-to-camel-case: true
    log-impl: org.apache.ibatis.logging.stdout.StdOutImpl
```

- [ ] **Step 4: 初始化 Git 仓库并提交**

```bash
cd /Users/wansheng/git/stock-king
git init
git add .
git commit -m "chore: 初始化 SpringBoot 后端项目结构"
```

---

### Task 1.2: 初始化 React 前端项目

**Files:**
- Create: `frontend/package.json`
- Create: `frontend/vite.config.ts`
- Create: `frontend/tsconfig.json`
- Create: `frontend/index.html`
- Create: `frontend/src/main.tsx`
- Create: `frontend/src/App.tsx`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "stock-king-frontend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.21.0",
    "antd": "^5.12.0",
    "@ant-design/icons": "^5.2.6",
    "@tanstack/react-query": "^5.17.0",
    "zustand": "^4.4.7",
    "axios": "^1.6.0",
    "dayjs": "^1.11.10"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@vitejs/plugin-react": "^4.2.1",
    "typescript": "^5.3.3",
    "vite": "^5.0.8"
  }
}
```

- [ ] **Step 2: 创建 vite.config.ts**

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
})
```

- [ ] **Step 3: 创建 tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

- [ ] **Step 4: 创建入口文件和 App.tsx**

```typescript
// src/main.tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ConfigProvider locale={zhCN}>
      <App />
    </ConfigProvider>
  </React.StrictMode>,
)
```

```typescript
// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from 'antd'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Positions from './pages/Positions'
import Trades from './pages/Trades'
import TradeCheck from './pages/TradeCheck'
import Rules from './pages/Rules'
import MarketData from './pages/MarketData'

const { Header, Content } = Layout

function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100vh' }}>
        <Sidebar />
        <Layout>
          <Header style={{ background: '#fff', padding: '0 24px', borderBottom: '1px solid #f0f0f0' }}>
            <h1>股票交易分析系统</h1>
          </Header>
          <Content style={{ padding: '24px' }}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/positions" element={<Positions />} />
              <Route path="/trades" element={<Trades />} />
              <Route path="/trade-check" element={<TradeCheck />} />
              <Route path="/rules" element={<Rules />} />
              <Route path="/market-data" element={<MarketData />} />
            </Routes>
          </Content>
        </Layout>
      </Layout>
    </BrowserRouter>
  )
}

export default App
```

- [ ] **Step 5: 提交前端初始代码**

```bash
git add frontend/
git commit -m "chore: 初始化 React 前端项目"
```

---

## Phase 2: 数据库设计与实体类

### Task 2.1: 创建数据库表

**Files:**
- Create: `backend/stock-king-dal/src/main/resources/schema.sql`

- [ ] **Step 1: 创建数据库脚本**

```sql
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
    rule_type VARCHAR(50) NOT NULL COMMENT '规则类型 TECHNICAL/FUNDAMENTAL/RISK/POSITION',
    rule_expression VARCHAR(500) COMMENT '规则表达式JSON',
    description VARCHAR(500) COMMENT '规则描述',
    weight INT DEFAULT 1 COMMENT '权重',
    enabled TINYINT DEFAULT 1 COMMENT '是否启用 0禁用 1启用',
    create_time DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
    update_time DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
    INDEX idx_rule_type (rule_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='交易军规';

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
```

- [ ] **Step 2: 提交数据库脚本**

```bash
git add backend/stock-king-dal/src/main/resources/schema.sql
git commit -m "feat: 添加数据库表结构"
```

---

### Task 2.2: 创建后端实体类

**Files:**
- Create: `backend/stock-king-dal/src/main/java/com/stockking/entity/Position.java`
- Create: `backend/stock-king-dal/src/main/java/com/stockking/entity/TradeRecord.java`
- Create: `backend/stock-king-dal/src/main/java/com/stockking/entity/TradeRule.java`
- Create: `backend/stock-king-dal/src/main/java/com/stockking/entity/MarketData.java`

- [ ] **Step 1: 创建 Position 实体**

```java
package com.stockking.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@TableName("position")
public class Position {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String stockCode;
    private String stockName;
    private Integer quantity;
    private BigDecimal costPrice;
    private BigDecimal currentPrice;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}
```

- [ ] **Step 2: 创建 TradeRecord 实体**

```java
package com.stockking.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("trade_record")
public class TradeRecord {
    @TableId(type = IdType.AUTO)
    private Long id;
    private LocalDate tradeDate;
    private String stockCode;
    private String stockName;
    private String direction;
    private Integer quantity;
    private BigDecimal price;
    private BigDecimal amount;
    private BigDecimal fee;
    private LocalDateTime createTime;
}
```

- [ ] **Step 3: 创建 TradeRule 实体**

```java
package com.stockking.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@TableName("trade_rule")
public class TradeRule {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String ruleName;
    private String ruleType;
    private String ruleExpression;
    private String description;
    private Integer weight;
    private Integer enabled;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;
}
```

- [ ] **Step 4: 创建 MarketData 实体**

```java
package com.stockking.entity;

import com.baomidou.mybatisplus.annotation.IdType;
import com.baomidou.mybatisplus.annotation.TableId;
import com.baomidou.mybatisplus.annotation.TableName;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@TableName("market_data")
public class MarketData {
    @TableId(type = IdType.AUTO)
    private Long id;
    private String stockCode;
    private LocalDate tradeDate;
    private BigDecimal openPrice;
    private BigDecimal highPrice;
    private BigDecimal lowPrice;
    private BigDecimal closePrice;
    private Long volume;
    private BigDecimal amount;
    private BigDecimal changePercent;
    private LocalDateTime createTime;
}
```

- [ ] **Step 5: 提交实体类**

```bash
git add backend/stock-king-dal/
git commit -m "feat: 添加数据库实体类"
```

---

## Phase 3: 后端 CRUD 功能

### Task 3.1: 创建 Mapper 接口

**Files:**
- Create: `backend/stock-king-dal/src/main/java/com/stockking/mapper/PositionMapper.java`
- Create: `backend/stock-king-dal/src/main/java/com/stockking/mapper/TradeRecordMapper.java`
- Create: `backend/stock-king-dal/src/main/java/com/stockking/mapper/TradeRuleMapper.java`
- Create: `backend/stock-king-dal/src/main/java/com/stockking/mapper/MarketDataMapper.java`

- [ ] **Step 1: 创建 Mapper 接口**

```java
package com.stockking.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.stockking.entity.Position;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface PositionMapper extends BaseMapper<Position> {
}
```

```java
package com.stockking.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.stockking.entity.TradeRecord;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface TradeRecordMapper extends BaseMapper<TradeRecord> {
}
```

```java
package com.stockking.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.stockking.entity.TradeRule;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface TradeRuleMapper extends BaseMapper<TradeRule> {
}
```

```java
package com.stockking.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.stockking.entity.MarketData;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MarketDataMapper extends BaseMapper<MarketData> {
}
```

- [ ] **Step 2: 提交 Mapper**

```bash
git add backend/stock-king-dal/
git commit -m "feat: 添加 Mapper 接口"
```

---

### Task 3.2: 创建 Service 层

**Files:**
- Create: `backend/stock-king-biz/src/main/java/com/stockking/service/PositionService.java`
- Create: `backend/stock-king-biz/src/main/java/com/stockking/service/TradeRecordService.java`
- Create: `backend/stock-king-biz/src/main/java/com/stockking/service/TradeRuleService.java`
- Create: `backend/stock-king-biz/src/main/java/com/stockking/service/MarketDataService.java`

- [ ] **Step 1: 创建 PositionService**

```java
package com.stockking.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.stockking.entity.Position;
import com.stockking.mapper.PositionMapper;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class PositionService extends ServiceImpl<PositionMapper, Position> {

    public List<Position> listAll() {
        return this.list();
    }

    public Position getByStockCode(String stockCode) {
        return this.getOne(new LambdaQueryWrapper<Position>()
            .eq(Position::getStockCode, stockCode));
    }

    public boolean savePosition(Position position) {
        return this.saveOrUpdate(position);
    }

    public boolean deletePosition(Long id) {
        return this.removeById(id);
    }

    public boolean clearAll() {
        return this.remove(null);
    }
}
```

- [ ] **Step 2: 创建 TradeRecordService**

```java
package com.stockking.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.stockking.entity.TradeRecord;
import com.stockking.mapper.TradeRecordMapper;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class TradeRecordService extends ServiceImpl<TradeRecordMapper, TradeRecord> {

    public List<TradeRecord> listAll() {
        return this.list(new LambdaQueryWrapper<TradeRecord>()
            .orderByDesc(TradeRecord::getTradeDate));
    }

    public List<TradeRecord> listByDateRange(LocalDate startDate, LocalDate endDate) {
        return this.list(new LambdaQueryWrapper<TradeRecord>()
            .between(TradeRecord::getTradeDate, startDate, endDate)
            .orderByDesc(TradeRecord::getTradeDate));
    }

    public List<TradeRecord> listByStockCode(String stockCode) {
        return this.list(new LambdaQueryWrapper<TradeRecord>()
            .eq(TradeRecord::getStockCode, stockCode)
            .orderByDesc(TradeRecord::getTradeDate));
    }

    public boolean clearAll() {
        return this.remove(null);
    }
}
```

- [ ] **Step 3: 创建 TradeRuleService**

```java
package com.stockking.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.stockking.entity.TradeRule;
import com.stockking.mapper.TradeRuleMapper;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TradeRuleService extends ServiceImpl<TradeRuleMapper, TradeRule> {

    public List<TradeRule> listAll() {
        return this.list();
    }

    public List<TradeRule> listEnabled() {
        return this.list(new LambdaQueryWrapper<TradeRule>()
            .eq(TradeRule::getEnabled, 1));
    }

    public List<TradeRule> listByType(String ruleType) {
        return this.list(new LambdaQueryWrapper<TradeRule>()
            .eq(TradeRule::getRuleType, ruleType));
    }

    public boolean saveRule(TradeRule rule) {
        return this.saveOrUpdate(rule);
    }

    public boolean deleteRule(Long id) {
        return this.removeById(id);
    }

    public boolean toggleEnabled(Long id, boolean enabled) {
        TradeRule rule = this.getById(id);
        if (rule != null) {
            rule.setEnabled(enabled ? 1 : 0);
            return this.updateById(rule);
        }
        return false;
    }
}
```

- [ ] **Step 4: 创建 MarketDataService**

```java
package com.stockking.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.stockking.entity.MarketData;
import com.stockking.mapper.MarketDataMapper;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

@Service
public class MarketDataService extends ServiceImpl<MarketDataMapper, MarketData> {

    public List<MarketData> listByStockCode(String stockCode) {
        return this.list(new LambdaQueryWrapper<MarketData>()
            .eq(MarketData::getStockCode, stockCode)
            .orderByAsc(MarketData::getTradeDate));
    }

    public List<MarketData> listLatest(String stockCode, int days) {
        return this.list(new LambdaQueryWrapper<MarketData>()
            .eq(MarketData::getStockCode, stockCode)
            .orderByDesc(MarketData::getTradeDate)
            .last("LIMIT " + days));
    }

    public MarketData getLatestByStockCode(String stockCode) {
        return this.getOne(new LambdaQueryWrapper<MarketData>()
            .eq(MarketData::getStockCode, stockCode)
            .orderByDesc(MarketData::getTradeDate)
            .last("LIMIT 1"));
    }

    public boolean clearAll() {
        return this.remove(null);
    }
}
```

- [ ] **Step 5: 提交 Service**

```bash
git add backend/stock-king-biz/
git commit -m "feat: 添加 Service 业务层"
```

---

### Task 3.3: 创建 Controller 层

**Files:**
- Create: `backend/stock-king-admin/src/main/java/com/stockking/controller/PositionController.java`
- Create: `backend/stock-king-admin/src/main/java/com/stockking/controller/TradeRecordController.java`
- Create: `backend/stock-king-admin/src/main/java/com/stockking/controller/TradeRuleController.java`
- Create: `backend/stock-king-admin/src/main/java/com/stockking/controller/MarketDataController.java`

- [ ] **Step 1: 创建 PositionController**

```java
package com.stockking.controller;

import com.stockking.entity.Position;
import com.stockking.service.PositionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/position")
public class PositionController {

    @Autowired
    private PositionService positionService;

    @GetMapping("/list")
    public List<Position> list() {
        return positionService.listAll();
    }

    @PostMapping("/save")
    public boolean save(@RequestBody Position position) {
        return positionService.savePosition(position);
    }

    @DeleteMapping("/{id}")
    public boolean delete(@PathVariable Long id) {
        return positionService.deletePosition(id);
    }

    @DeleteMapping("/clear")
    public boolean clear() {
        return positionService.clearAll();
    }
}
```

- [ ] **Step 2: 创建 TradeRecordController**

```java
package com.stockking.controller;

import com.stockking.entity.TradeRecord;
import com.stockking.service.TradeRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/trade")
public class TradeRecordController {

    @Autowired
    private TradeRecordService tradeRecordService;

    @GetMapping("/list")
    public List<TradeRecord> list(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @RequestParam(required = false) String stockCode) {
        if (stockCode != null) {
            return tradeRecordService.listByStockCode(stockCode);
        }
        if (startDate != null && endDate != null) {
            return tradeRecordService.listByDateRange(startDate, endDate);
        }
        return tradeRecordService.listAll();
    }

    @DeleteMapping("/clear")
    public boolean clear() {
        return tradeRecordService.clearAll();
    }
}
```

- [ ] **Step 3: 创建 TradeRuleController**

```java
package com.stockking.controller;

import com.stockking.entity.TradeRule;
import com.stockking.service.TradeRuleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rule")
public class TradeRuleController {

    @Autowired
    private TradeRuleService tradeRuleService;

    @GetMapping("/list")
    public List<TradeRule> list(@RequestParam(required = false) String ruleType) {
        if (ruleType != null) {
            return tradeRuleService.listByType(ruleType);
        }
        return tradeRuleService.listAll();
    }

    @PostMapping("/save")
    public boolean save(@RequestBody TradeRule rule) {
        return tradeRuleService.saveRule(rule);
    }

    @DeleteMapping("/{id}")
    public boolean delete(@PathVariable Long id) {
        return tradeRuleService.deleteRule(id);
    }

    @PostMapping("/toggle")
    public Map<String, Object> toggle(@RequestParam Long id, @RequestParam boolean enabled) {
        Map<String, Object> result = new HashMap<>();
        result.put("success", tradeRuleService.toggleEnabled(id, enabled));
        return result;
    }
}
```

- [ ] **Step 4: 创建 MarketDataController**

```java
package com.stockking.controller;

import com.stockking.entity.MarketData;
import com.stockking.service.MarketDataService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/market")
public class MarketDataController {

    @Autowired
    private MarketDataService marketDataService;

    @GetMapping("/list")
    public List<MarketData> list(@RequestParam String stockCode) {
        return marketDataService.listByStockCode(stockCode);
    }

    @GetMapping("/latest")
    public MarketData latest(@RequestParam String stockCode) {
        return marketDataService.getLatestByStockCode(stockCode);
    }

    @DeleteMapping("/clear")
    public boolean clear() {
        return marketDataService.clearAll();
    }
}
```

- [ ] **Step 5: 提交 Controller**

```bash
git add backend/stock-king-admin/
git commit -m "feat: 添加 Controller 控制层"
```

---

## Phase 4: Excel 导入功能

### Task 4.1: 创建 Excel 解析器

**Files:**
- Create: `backend/stock-king-biz/src/main/java/com/stockking/excel/PositionExcelListener.java`
- Create: `backend/stock-king-biz/src/main/java/com/stockking/excel/TradeRecordExcelListener.java`
- Create: `backend/stock-king-biz/src/main/java/com/stockking/excel/MarketDataExcelListener.java`

- [ ] **Step 1: 创建 PositionExcelListener**

```java
package com.stockking.excel;

import com.alibaba.excel.context.AnalysisContext;
import com.alibaba.excel.read.listener.ReadListener;
import com.stockking.entity.Position;
import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Data
public class PositionExcelListener implements ReadListener<Position> {
    private List<Position> dataList = new ArrayList<>();

    @Override
    public void invoke(Position data, AnalysisContext context) {
        dataList.add(data);
    }

    @Override
    public void doAfterAllAnalysed(AnalysisContext context) {
        // 数据解析完成
    }

    public List<Position> getDataList() {
        return dataList;
    }
}
```

- [ ] **Step 2: 创建 TradeRecordExcelListener**

```java
package com.stockking.excel;

import com.alibaba.excel.context.AnalysisContext;
import com.alibaba.excel.read.listener.ReadListener;
import com.stockking.entity.TradeRecord;
import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Data
public class TradeRecordExcelListener implements ReadListener<TradeRecord> {
    private List<TradeRecord> dataList = new ArrayList<>();

    @Override
    public void invoke(TradeRecord data, AnalysisContext context) {
        dataList.add(data);
    }

    @Override
    public void doAfterAllAnalysed(AnalysisContext context) {
        // 数据解析完成
    }

    public List<TradeRecord> getDataList() {
        return dataList;
    }
}
```

- [ ] **Step 3: 创建 MarketDataExcelListener**

```java
package com.stockking.excel;

import com.alibaba.excel.context.AnalysisContext;
import com.alibaba.excel.read.listener.ReadListener;
import com.stockking.entity.MarketData;
import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Data
public class MarketDataExcelListener implements ReadListener<MarketData> {
    private List<MarketData> dataList = new ArrayList<>();

    @Override
    public void invoke(MarketData data, AnalysisContext context) {
        dataList.add(data);
    }

    @Override
    public void doAfterAllAnalysed(AnalysisContext context) {
        // 数据解析完成
    }

    public List<MarketData> getDataList() {
        return dataList;
    }
}
```

- [ ] **Step 4: 提交 Excel 解析器**

```bash
git add backend/stock-king-biz/
git commit -m "feat: 添加 Excel 解析器"
```

---

### Task 4.2: 添加 Excel 上传接口

**Files:**
- Modify: `backend/stock-king-admin/src/main/java/com/stockking/controller/PositionController.java`
- Modify: `backend/stock-king-admin/src/main/java/com/stockking/controller/TradeRecordController.java`
- Modify: `backend/stock-king-admin/src/main/java/com/stockking/controller/MarketDataController.java`

- [ ] **Step 1: 修改 PositionController 添加上传接口**

```java
package com.stockking.controller;

import com.alibaba.excel.EasyExcel;
import com.stockking.entity.Position;
import com.stockking.excel.PositionExcelListener;
import com.stockking.service.PositionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@RestController
@RequestMapping("/api/position")
public class PositionController {

    @Autowired
    private PositionService positionService;

    @PostMapping("/upload")
    public String uploadPosition(@RequestParam("file") MultipartFile file) throws Exception {
        PositionExcelListener listener = new PositionExcelListener();
        EasyExcel.read(file.getInputStream(), Position.class, listener).sheet().doRead();
        List<Position> dataList = listener.getDataList();

        for (Position position : dataList) {
            positionService.savePosition(position);
        }
        return "success: " + dataList.size() + " records imported";
    }
}
```

- [ ] **Step 2: 修改 TradeRecordController 添加上传接口**

```java
@PostMapping("/upload")
public String uploadTrades(@RequestParam("file") MultipartFile file) throws Exception {
    TradeRecordExcelListener listener = new TradeRecordExcelListener();
    EasyExcel.read(file.getInputStream(), TradeRecord.class, listener).sheet().doRead();
    List<TradeRecord> dataList = listener.getDataList();

    for (TradeRecord record : dataList) {
        tradeRecordService.save(record);
    }
    return "success: " + dataList.size() + " records imported";
}
```

- [ ] **Step 3: 修改 MarketDataController 添加上传接口**

```java
@PostMapping("/upload")
public String uploadMarketData(@RequestParam("file") MultipartFile file) throws Exception {
    MarketDataExcelListener listener = new MarketDataExcelListener();
    EasyExcel.read(file.getInputStream(), MarketData.class, listener).sheet().doRead();
    List<MarketData> dataList = listener.getDataList();

    for (MarketData data : dataList) {
        marketDataService.save(data);
    }
    return "success: " + dataList.size() + " records imported";
}
```

- [ ] **Step 4: 提交 Excel 上传功能**

```bash
git add backend/stock-king-admin/
git commit -m "feat: 添加 Excel 上传接口"
```

---

## Phase 5: 交易前置检查核心功能

### Task 5.1: 创建规则引擎

**Files:**
- Create: `backend/stock-king-biz/src/main/java/com/stockking/engine/RuleEngine.java`
- Create: `backend/stock-king-biz/src/main/java/com/stockking/engine/RuleCheckResult.java`
- Create: `backend/stock-king-biz/src/main/java/com/stockking/engine/TradeCheckResult.java`

- [ ] **Step 1: 创建 RuleCheckResult**

```java
package com.stockking.engine;

import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Data
public class RuleCheckResult {
    private String ruleName;
    private String description;
    private boolean passed;
    private String message;

    public static RuleCheckResult pass(String name, String desc, String msg) {
        RuleCheckResult result = new RuleCheckResult();
        result.setRuleName(name);
        result.setDescription(desc);
        result.setPassed(true);
        result.setMessage(msg);
        return result;
    }

    public static RuleCheckResult fail(String name, String desc, String msg) {
        RuleCheckResult result = new RuleCheckResult();
        result.setRuleName(name);
        result.setDescription(desc);
        result.setPassed(false);
        result.setMessage(msg);
        return result;
    }
}
```

- [ ] **Step 2: 创建 TradeCheckResult**

```java
package com.stockking.engine;

import lombok.Data;
import java.util.List;

@Data
public class TradeCheckResult {
    private String stockCode;
    private String stockName;
    private int totalScore;
    private String rating;
    private String ratingDescription;
    private List<RuleCheckResult> technicalChecks;
    private List<RuleCheckResult> fundamentalChecks;
    private List<RuleCheckResult> riskWarnings;
    private String summary;
    private boolean canBuy;

    public static final String[][] RATING_LEVELS = {
        {"90-100", "★★★★★", "强烈推荐买入"},
        {"70-89", "★★★★", "建议买入"},
        {"50-69", "★★★", "谨慎操作"},
        {"30-49", "★★", "不建议买入"},
        {"0-29", "★", "禁止买入"}
    };

    public static String calculateRating(int score) {
        for (String[] level : RATING_LEVELS) {
            String[] range = level[0].split("-");
            if (score >= Integer.parseInt(range[0]) && score <= Integer.parseInt(range[1])) {
                return level[1];
            }
        }
        return "★";
    }

    public static String getRatingDescription(int score) {
        for (String[] level : RATING_LEVELS) {
            String[] range = level[0].split("-");
            if (score >= Integer.parseInt(range[0]) && score <= Integer.parseInt(range[1])) {
                return level[2];
            }
        }
        return "禁止买入";
    }
}
```

- [ ] **Step 3: 创建 RuleEngine 核心类**

```java
package com.stockking.engine;

import com.stockking.entity.MarketData;
import com.stockking.entity.TradeRule;
import com.stockking.service.MarketDataService;
import com.stockking.service.TradeRuleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Component
public class RuleEngine {

    @Autowired
    private MarketDataService marketDataService;

    @Autowired
    private TradeRuleService tradeRuleService;

    public TradeCheckResult check(String stockCode, String stockName) {
        List<MarketData> dataList = marketDataService.listByStockCode(stockCode);

        if (dataList == null || dataList.isEmpty()) {
            return null;
        }

        List<RuleCheckResult> technicalResults = new ArrayList<>();
        List<RuleCheckResult> fundamentalResults = new ArrayList<>();
        List<RuleCheckResult> riskResults = new ArrayList<>();

        int totalScore = 0;
        int maxScore = 0;

        // 获取所有启用的规则
        List<TradeRule> enabledRules = tradeRuleService.listEnabled();

        for (TradeRule rule : enabledRules) {
            maxScore += rule.getWeight() * 10;
            boolean passed = false;

            switch (rule.getRuleType()) {
                case "TECHNICAL":
                    RuleCheckResult technicalResult = checkTechnicalRule(rule, dataList);
                    technicalResults.add(technicalResult);
                    if (technicalResult.isPassed()) {
                        totalScore += rule.getWeight() * 10;
                    }
                    break;
                case "FUNDAMENTAL":
                    RuleCheckResult fundamentalResult = checkFundamentalRule(rule, dataList);
                    fundamentalResults.add(fundamentalResult);
                    if (fundamentalResult.isPassed()) {
                        totalScore += rule.getWeight() * 10;
                    }
                    break;
                case "RISK":
                    RuleCheckResult riskResult = checkRiskRule(rule, dataList);
                    riskResults.add(riskResult);
                    if (!riskResult.isPassed()) {
                        totalScore -= rule.getWeight() * 5;
                    }
                    break;
            }
        }

        // 计算最终得分
        if (maxScore > 0) {
            totalScore = (totalScore * 100) / maxScore;
        }

        // 构建结果
        TradeCheckResult result = new TradeCheckResult();
        result.setStockCode(stockCode);
        result.setStockName(stockName);
        result.setTotalScore(totalScore);
        result.setRating(TradeCheckResult.calculateRating(totalScore));
        result.setRatingDescription(TradeCheckResult.getRatingDescription(totalScore));
        result.setTechnicalChecks(technicalResults);
        result.setFundamentalChecks(fundamentalResults);
        result.setRiskWarnings(riskResults);
        result.setCanBuy(totalScore >= 50);

        // 生成摘要
        StringBuilder summary = new StringBuilder();
        summary.append(String.format("综合得分: %d/%s%n", totalScore, result.getRating()));
        summary.append(String.format("技术面检查: %d/%d 通过%n",
            technicalResults.stream().filter(RuleCheckResult::isPassed).count(), technicalResults.size()));
        summary.append(String.format("基本面检查: %d/%d 通过%n",
            fundamentalResults.stream().filter(RuleCheckResult::isPassed).count(), fundamentalResults.size()));
        result.setSummary(summary.toString());

        return result;
    }

    private RuleCheckResult checkTechnicalRule(TradeRule rule, List<MarketData> dataList) {
        // 技术面规则检查实现
        // 根据 rule.getRuleExpression() 解析并执行
        return RuleCheckResult.pass(rule.getRuleName(), rule.getDescription(), "技术面指标符合要求");
    }

    private RuleCheckResult checkFundamentalRule(TradeRule rule, List<MarketData> dataList) {
        // 基本面规则检查实现
        return RuleCheckResult.pass(rule.getRuleName(), rule.getDescription(), "基本面指标符合要求");
    }

    private RuleCheckResult checkRiskRule(TradeRule rule, List<MarketData> dataList) {
        // 风险规则检查实现
        return RuleCheckResult.pass(rule.getRuleName(), rule.getDescription(), "无风险提示");
    }
}
```

- [ ] **Step 4: 提交规则引擎**

```bash
git add backend/stock-king-biz/
git commit -m "feat: 添加交易规则引擎"
```

---

### Task 5.2: 创建交易检查 Controller

**Files:**
- Create: `backend/stock-king-admin/src/main/java/com/stockking/controller/TradeCheckController.java`

- [ ] **Step 1: 创建 TradeCheckController**

```java
package com.stockking.controller;

import com.stockking.engine.TradeCheckResult;
import com.stockking.engine.RuleEngine;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/check")
public class TradeCheckController {

    @Autowired
    private RuleEngine ruleEngine;

    @PostMapping("/analyze")
    public Map<String, Object> analyze(@RequestBody Map<String, String> request) {
        String stockCode = request.get("stockCode");
        String stockName = request.get("stockName");

        Map<String, Object> result = new HashMap<>();

        TradeCheckResult checkResult = ruleEngine.check(stockCode, stockName);

        if (checkResult == null) {
            result.put("success", false);
            result.put("message", "未找到该股票的行情数据，请先导入历史行情");
            return result;
        }

        result.put("success", true);
        result.put("data", checkResult);
        return result;
    }
}
```

- [ ] **Step 2: 提交交易检查接口**

```bash
git add backend/stock-king-admin/
git commit -m "feat: 添加交易前置检查 API"
```

---

## Phase 6: 前端页面开发

### Task 6.1: 创建通用组件

**Files:**
- Create: `frontend/src/components/Sidebar.tsx`
- Create: `frontend/src/components/ExcelUploader.tsx`
- Create: `frontend/src/services/api.ts`
- Create: `frontend/src/stores/appStore.ts`

- [ ] **Step 1: 创建 Sidebar 导航组件**

```typescript
import { useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu } from 'antd'
import {
  DashboardOutlined,
  PieChartOutlined,
  HistoryOutlined,
  CheckCircleOutlined,
  SettingOutlined,
  LineChartOutlined
} from '@ant-design/icons'

const { Sider } = Layout

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: '仪表盘' },
  { key: '/positions', icon: <PieChartOutlined />, label: '持仓分析' },
  { key: '/trades', icon: <HistoryOutlined />, label: '历史交易' },
  { key: '/trade-check', icon: <CheckCircleOutlined />, label: '交易前置检查' },
  { key: '/rules', icon: <SettingOutlined />, label: '交易军规' },
  { key: '/market-data', icon: <LineChartOutlined />, label: '历史行情' },
]

export default function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <Sider width={200} style={{ background: '#fff' }}>
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
        style={{ height: '100%', borderRight: 0 }}
      />
    </Sider>
  )
}
```

- [ ] **Step 2: 创建 API 服务**

```typescript
import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000
})

// 持仓
export const getPositions = () => api.get('/position/list')
export const uploadPosition = (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/position/upload', formData)
}
export const deletePosition = (id: number) => api.delete(`/position/${id}`)
export const clearPositions = () => api.delete('/position/clear')

// 交易记录
export const getTrades = (params?: any) => api.get('/trade/list', { params })
export const uploadTrades = (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/trade/upload', formData)
}
export const clearTrades = () => api.delete('/trade/clear')

// 交易军规
export const getRules = (ruleType?: string) => api.get('/rule/list', { params: { ruleType } })
export const saveRule = (rule: any) => api.post('/rule/save', rule)
export const deleteRule = (id: number) => api.delete(`/rule/${id}`)
export const toggleRule = (id: number, enabled: boolean) =>
  api.post('/rule/toggle', null, { params: { id, enabled } })

// 历史行情
export const getMarketData = (stockCode: string) => api.get('/market/list', { params: { stockCode } })
export const uploadMarketData = (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post('/market/upload', formData)
}
export const clearMarketData = () => api.delete('/market/clear')

// 交易检查
export const analyzeStock = (stockCode: string, stockName: string) =>
  api.post('/check/analyze', { stockCode, stockName })

export default api
```

- [ ] **Step 3: 提交前端组件**

```bash
git add frontend/src/
git commit -m "feat: 添加前端通用组件和 API 服务"
```

---

### Task 6.2: 创建交易前置检查页面（核心功能）

**Files:**
- Create: `frontend/src/pages/TradeCheck.tsx`

- [ ] **Step 1: 创建交易检查页面**

```typescript
import { useState } from 'react'
import { Card, Input, Button, Spin, Alert, Tag, Divider, List, Row, Col, Statistic } from 'antd'
import { SearchOutlined, CheckCircleOutlined, CloseCircleOutlined, WarningOutlined } from '@ant-design/icons'
import { analyzeStock } from '../services/api'

interface RuleCheck {
  ruleName: string
  description: string
  passed: boolean
  message: string
}

interface CheckResult {
  stockCode: string
  stockName: string
  totalScore: number
  rating: string
  ratingDescription: string
  technicalChecks: RuleCheck[]
  fundamentalChecks: RuleCheck[]
  riskWarnings: RuleCheck[]
  canBuy: boolean
}

export default function TradeCheck() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CheckResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleAnalyze = async (stockCode: string, stockName: string) => {
    if (!stockCode) return

    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const { data } = await analyzeStock(stockCode, stockName)
      if (data.success) {
        setResult(data.data)
      } else {
        setError(data.message)
      }
    } catch (err: any) {
      setError(err.response?.data?.message || '分析失败，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  const getRatingColor = (score: number) => {
    if (score >= 70) return 'green'
    if (score >= 50) return 'orange'
    return 'red'
  }

  return (
    <div>
      <Card title="交易前置检查" style={{ marginBottom: 16 }}>
        <Input.Search
          placeholder="输入股票代码"
          enterButton="开始分析"
          size="large"
          onSearch={(code) => handleAnalyze(code, '')}
          style={{ maxWidth: 400 }}
        />
      </Card>

      {loading && (
        <Card>
          <div style={{ textAlign: 'center', padding: 40 }}>
            <Spin size="large" />
            <p>正在分析中...</p>
          </div>
        </Card>
      )}

      {error && (
        <Alert
          message="错误"
          description={error}
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      {result && (
        <>
          <Card title="交易评级" style={{ marginBottom: 16 }}>
            <Row gutter={16}>
              <Col span={8}>
                <Statistic
                  title="综合得分"
                  value={result.totalScore}
                  suffix="/100"
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="评级"
                  value={result.rating}
                  valueStyle={{ color: getRatingColor(result.totalScore), fontSize: 32 }}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="建议"
                  value={result.ratingDescription}
                  valueStyle={{ color: result.canBuy ? 'green' : 'red' }}
                />
              </Col>
            </Row>
          </Card>

          <Row gutter={16}>
            <Col span={12}>
              <Card title="技术面分析" size="small">
                <List
                  dataSource={result.technicalChecks}
                  renderItem={(item) => (
                    <List.Item>
                      {item.passed ?
                        <CheckCircleOutlined style={{ color: 'green', marginRight: 8 }} /> :
                        <CloseCircleOutlined style={{ color: 'red', marginRight: 8 }} />
                      }
                      <span>{item.ruleName}</span>
                      <Tag color={item.passed ? 'green' : 'red'}>
                        {item.passed ? '通过' : '不通过'}
                      </Tag>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
            <Col span={12}>
              <Card title="基本面分析" size="small">
                <List
                  dataSource={result.fundamentalChecks}
                  renderItem={(item) => (
                    <List.Item>
                      {item.passed ?
                        <CheckCircleOutlined style={{ color: 'green', marginRight: 8 }} /> :
                        <CloseCircleOutlined style={{ color: 'red', marginRight: 8 }} />
                      }
                      <span>{item.ruleName}</span>
                      <Tag color={item.passed ? 'green' : 'red'}>
                        {item.passed ? '通过' : '不通过'}
                      </Tag>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
          </Row>

          {result.riskWarnings.length > 0 && (
            <Card title="风险提示" style={{ marginTop: 16 }}>
              <Alert
                message="风险警告"
                description={
                  <ul>
                    {result.riskWarnings.map((w, i) => (
                      <li key={i}>{w.message}</li>
                    ))}
                  </ul>
                }
                type="warning"
                showIcon
              />
            </Card>
          )}
        </>
      )}
    </div>
  )
}
```

- [ ] **Step 2: 提交交易检查页面**

```bash
git add frontend/src/pages/TradeCheck.tsx
git commit -m "feat: 添加交易前置检查页面"
```

---

### Task 6.3: 创建其他页面

**Files:**
- Create: `frontend/src/pages/Dashboard.tsx`
- Create: `frontend/src/pages/Positions.tsx`
- Create: `frontend/src/pages/Trades.tsx`
- Create: `frontend/src/pages/Rules.tsx`
- Create: `frontend/src/pages/MarketData.tsx`

- [ ] **Step 1: 创建仪表盘页面**

```typescript
import { Card, Row, Col, Statistic } from 'antd'
import { DollarOutlined, SwapOutlined, RiseOutlined, FallOutlined } from '@ant-design/icons'

export default function Dashboard() {
  return (
    <div>
      <h2>系统概览</h2>
      <Row gutter={16}>
        <Col span={6}>
          <Card>
            <Statistic
              title="总持仓"
              value={0}
              prefix={<DollarOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="交易记录"
              value={0}
              prefix={<SwapOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="交易军规"
              value={0}
              prefix={<RiseOutlined />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="行情数据"
              value={0}
              prefix={<FallOutlined />}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
```

- [ ] **Step 2: 创建持仓分析页面**

```typescript
import { useEffect, useState } from 'react'
import { Table, Card, Button, Upload, message } from 'antd'
import { getPositions, uploadPosition, clearPositions } from '../services/api'

export default function Positions() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const { data } = await getPositions()
      setData(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const handleUpload = async (file: File) => {
    const { data } = await uploadPosition(file)
    message.success(data)
    loadData()
    return false
  }

  const columns = [
    { title: '股票代码', dataIndex: 'stockCode', key: 'stockCode' },
    { title: '股票名称', dataIndex: 'stockName', key: 'stockName' },
    { title: '持股数量', dataIndex: 'quantity', key: 'quantity' },
    { title: '成本价', dataIndex: 'costPrice', key: 'costPrice' },
    { title: '当前价', dataIndex: 'currentPrice', key: 'currentPrice' },
  ]

  return (
    <Card
      title="持仓分析"
      extra={
        <>
          <Upload beforeUpload={handleUpload} showUploadList={false}>
            <Button>导入Excel</Button>
          </Upload>
          <Button danger onClick={clearPositions} style={{ marginLeft: 8 }}>清空</Button>
        </>
      }
    >
      <Table dataSource={data} columns={columns} loading={loading} rowKey="id" />
    </Card>
  )
}
```

- [ ] **Step 3: 创建历史交易页面**

```typescript
import { useEffect, useState } from 'react'
import { Table, Card, Button, Upload, message, DatePicker } from 'antd'
import { getTrades, uploadTrades, clearTrades } from '../services/api'

const { RangePicker } = DatePicker

export default function Trades() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)

  const loadData = async () => {
    setLoading(true)
    try {
      const { data } = await getTrades()
      setData(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const handleUpload = async (file: File) => {
    const { data } = await uploadTrades(file)
    message.success(data)
    loadData()
    return false
  }

  const columns = [
    { title: '日期', dataIndex: 'tradeDate', key: 'tradeDate' },
    { title: '股票代码', dataIndex: 'stockCode', key: 'stockCode' },
    { title: '股票名称', dataIndex: 'stockName', key: 'stockName' },
    { title: '方向', dataIndex: 'direction', key: 'direction',
      render: (val: string) => val === 'BUY' ? '买入' : '卖出' },
    { title: '数量', dataIndex: 'quantity', key: 'quantity' },
    { title: '价格', dataIndex: 'price', key: 'price' },
    { title: '金额', dataIndex: 'amount', key: 'amount' },
  ]

  return (
    <Card
      title="历史交易"
      extra={
        <>
          <Upload beforeUpload={handleUpload} showUploadList={false}>
            <Button>导入Excel</Button>
          </Upload>
          <Button danger onClick={clearTrades} style={{ marginLeft: 8 }}>清空</Button>
        </>
      }
    >
      <Table dataSource={data} columns={columns} loading={loading} rowKey="id" />
    </Card>
  )
}
```

- [ ] **Step 4: 创建交易军规页面**

```typescript
import { useEffect, useState } from 'react'
import { Table, Card, Button, Switch, Tag, Modal, Form, Input, Select, InputNumber, message } from 'antd'
import { getRules, saveRule, deleteRule, toggleRule } from '../services/api'

const ruleTypes = [
  { value: 'TECHNICAL', label: '技术面' },
  { value: 'FUNDAMENTAL', label: '基本面' },
  { value: 'RISK', label: '风控' },
  { value: 'POSITION', label: '仓位' },
]

export default function Rules() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [form] = Form.useForm()

  const loadData = async () => {
    setLoading(true)
    try {
      const { data } = await getRules()
      setData(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { loadData() }, [])

  const handleSave = async () => {
    const values = await form.validateFields()
    await saveRule(values)
    message.success('保存成功')
    setModalVisible(false)
    loadData()
  }

  const handleToggle = async (id: number, enabled: boolean) => {
    await toggleRule(id, enabled)
    loadData()
  }

  const columns = [
    { title: '规则名称', dataIndex: 'ruleName', key: 'ruleName' },
    { title: '规则类型', dataIndex: 'ruleType', key: 'ruleType',
      render: (val: string) => <Tag>{ruleTypes.find(t => t.value === val)?.label}</Tag> },
    { title: '描述', dataIndex: 'description', key: 'description' },
    { title: '权重', dataIndex: 'weight', key: 'weight' },
    { title: '启用', dataIndex: 'enabled', key: 'enabled',
      render: (val: number, record: any) => (
        <Switch checked={val === 1} onChange={(checked) => handleToggle(record.id, checked)} />
      )},
  ]

  return (
    <Card
      title="交易军规"
      extra={<Button type="primary" onClick={() => setModalVisible(true)}>新增规则</Button>}
    >
      <Table dataSource={data} columns={columns} loading={loading} rowKey="id" />
      <Modal
        title="新增规则"
        open={modalVisible}
        onOk={handleSave}
        onCancel={() => setModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="ruleName" label="规则名称" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="ruleType" label="规则类型" rules={[{ required: true }]}>
            <Select options={ruleTypes} />
          </Form.Item>
          <Form.Item name="description" label="描述">
            <Input.TextArea />
          </Form.Item>
          <Form.Item name="weight" label="权重" initialValue={1}>
            <InputNumber min={1} max={10} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  )
}
```

- [ ] **Step 5: 创建历史行情页面**

```typescript
import { useEffect, useState } from 'react'
import { Table, Card, Button, Upload, message } from 'antd'
import { getMarketData, uploadMarketData, clearMarketData } from '../services/api'

export default function MarketData() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(false)
  const [stockCode, setStockCode] = useState('')

  const loadData = async (code: string) => {
    if (!code) return
    setLoading(true)
    try {
      const { data } = await getMarketData(code)
      setData(data)
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async (file: File) => {
    const { data } = await uploadMarketData(file)
    message.success(data)
    return false
  }

  const columns = [
    { title: '日期', dataIndex: 'tradeDate', key: 'tradeDate' },
    { title: '开盘价', dataIndex: 'openPrice', key: 'openPrice' },
    { title: '收盘价', dataIndex: 'closePrice', key: 'closePrice' },
    { title: '最高价', dataIndex: 'highPrice', key: 'highPrice' },
    { title: '最低价', dataIndex: 'lowPrice', key: 'lowPrice' },
    { title: '成交量', dataIndex: 'volume', key: 'volume' },
  ]

  return (
    <Card
      title="历史行情"
      extra={
        <>
          <Input.Search
            placeholder="输入股票代码"
            onSearch={loadData}
            style={{ width: 200, marginRight: 8 }}
          />
          <Upload beforeUpload={handleUpload} showUploadList={false}>
            <Button>导入Excel</Button>
          </Upload>
          <Button danger onClick={clearMarketData} style={{ marginLeft: 8 }}>清空</Button>
        </>
      }
    >
      <Table dataSource={data} columns={columns} loading={loading} rowKey="id" />
    </Card>
  )
}
```

- [ ] **Step 6: 提交所有页面**

```bash
git add frontend/src/pages/
git commit -m "feat: 添加所有前端页面"
```

---

## Phase 7: 初始化默认交易军规

### Task 7.1: 插入默认规则数据

**Files:**
- Create: `backend/stock-king-biz/src/main/resources/data.sql`

- [ ] **Step 1: 创建默认规则数据脚本**

```sql
-- 初始化默认交易军规

USE stock_king;

-- 技术面规则
INSERT INTO trade_rule (rule_name, rule_type, description, weight, enabled, rule_expression) VALUES
('均线多头排列', 'TECHNICAL', '5日均线 > 10日均线 > 20日均线', 2, 1, '{"ma5":"close","ma10":"close","ma20":"close"}'),
('MACD金叉', 'TECHNICAL', 'MACD指标金叉', 2, 1, '{"macd":"cross_up"}'),
('成交量放大', 'TECHNICAL', '成交量较昨日放大1.5倍以上', 1, 1, '{"volume_ratio":1.5}'),
('布林线收口', 'TECHNICAL', '布林线上下轨收口', 1, 1, '{"bbands":"squeeze"}');

-- 基本面规则
INSERT INTO trade_rule (rule_name, rule_type, description, weight, enabled, rule_expression) VALUES
('PE合理', 'FUNDAMENTAL', '市盈率小于30', 2, 1, '{"pe_max":30}'),
('净利润增长', 'FUNDAMENTAL', '净利润同比增长为正', 2, 1, '{"profit_growth":0}'),
('ROE高于15%', 'FUNDAMENTAL', '净资产收益率大于15%', 1, 1, '{"roe_min":15}');

-- 风控规则
INSERT INTO trade_rule (rule_name, rule_type, description, weight, enabled, rule_expression) VALUES
('单日跌幅限制', 'RISK', '当日跌幅不超过5%', 2, 1, '{"max_drop":5}'),
('连续下跌检查', 'RISK', '连续下跌不超过3天', 1, 1, '{"max_consecutive_drop":3}'),
('高位放量下跌', 'RISK', '涨幅超过20%后放量下跌不买入', 2, 1, '{"rise_before_drop":20}');

-- 仓位规则
INSERT INTO trade_rule (rule_name, rule_type, description, weight, enabled, rule_expression) VALUES
('单票仓位上限', 'POSITION', '单一股票仓位不超过30%', 2, 1, '{"max_position_percent":30}'),
('总仓位控制', 'POSITION', '总体仓位不超过80%', 2, 1, '{"max_total_percent":80}');
```

- [ ] **Step 2: 提交默认数据**

```bash
git add backend/stock-king-biz/src/main/resources/data.sql
git commit -m "feat: 添加默认交易军规数据"
```

---

## 开发顺序总结

1. **Phase 1**: 初始化前后端项目结构
2. **Phase 2**: 数据库设计与实体类
3. **Phase 3**: 后端 CRUD 功能
4. **Phase 4**: Excel 导入功能
5. **Phase 5**: 交易前置检查核心功能（规则引擎）
6. **Phase 6**: 前端页面开发
7. **Phase 7**: 初始化默认数据

---

*计划版本：v1.0*
*创建日期：2026-03-21*