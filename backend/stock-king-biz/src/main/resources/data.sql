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