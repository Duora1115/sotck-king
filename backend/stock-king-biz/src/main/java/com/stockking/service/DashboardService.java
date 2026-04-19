package com.stockking.service;

import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class DashboardService {

    /**
     * Get dashboard summary data
     */
    public Map<String, Object> getSummary() {
        Map<String, Object> summary = new HashMap<>();

        // Mock data - total assets
        summary.put("totalAssets", new BigDecimal("1000000.00"));
        summary.put("monthlyProfit", new BigDecimal("52000.00"));
        summary.put("monthlyProfitRate", "5.45%");
        summary.put("totalProfit", new BigDecimal("156000.00"));
        summary.put("totalProfitRate", "18.45%");

        // Active positions count
        summary.put("activePositions", 12);

        // Military rules compliance
        summary.put("militaryRules", Arrays.asList(
            createRuleItem("止损纪律", true, "严格遵守8%止损线"),
            createRuleItem("仓位控制", true, "单票仓位不超过20%"),
            createRuleItem("止盈纪律", true, "涨幅超过15%执行部分止盈"),
            createRuleItem("分散投资", true, "持仓股票数量控制在15只以内"),
            createRuleItem("复盘总结", false, "今日尚未完成复盘")
        ));

        summary.put("updateTime", LocalDateTime.now());

        return summary;
    }

    /**
     * Get equity curve data
     */
    public List<Map<String, Object>> getEquityCurve() {
        List<Map<String, Object>> curveData = new ArrayList<>();

        LocalDate today = LocalDate.now();

        // Generate mock equity curve for the past 30 days
        BigDecimal baseValue = new BigDecimal("850000.00");
        for (int i = 30; i >= 0; i--) {
            LocalDate date = today.minusDays(i);
            // Random daily change between -2% and +2.5%
            double changePercent = (Math.random() * 4.5 - 2) / 100;
            baseValue = baseValue.multiply(BigDecimal.valueOf(1 + changePercent));

            Map<String, Object> point = new HashMap<>();
            point.put("date", date.toString());
            point.put("value", baseValue.setScale(2, BigDecimal.ROUND_HALF_UP));

            curveData.add(point);
        }

        return curveData;
    }

    /**
     * Get recent actions
     */
    public List<Map<String, Object>> getRecentActions() {
        List<Map<String, Object>> actions = new ArrayList<>();

        // Mock recent actions
        actions.add(createAction("买入", "600519", "贵州茅台", 100, new BigDecimal("1650.00"), LocalDateTime.now().minusHours(2)));
        actions.add(createAction("卖出", "000858", "五粮液", 200, new BigDecimal("185.50"), LocalDateTime.now().minusHours(5)));
        actions.add(createAction("买入", "601318", "中国平安", 500, new BigDecimal("48.20"), LocalDateTime.now().minusDays(1)));
        actions.add(createAction("止损", "600036", "招商银行", 1000, new BigDecimal("35.80"), LocalDateTime.now().minusDays(1)));
        actions.add(createAction("止盈", "300750", "宁德时代", 50, new BigDecimal("520.00"), LocalDateTime.now().minusDays(2)));

        return actions;
    }

    private Map<String, Object> createRuleItem(String name, boolean passed, String description) {
        Map<String, Object> rule = new HashMap<>();
        rule.put("name", name);
        rule.put("passed", passed);
        rule.put("description", description);
        return rule;
    }

    private Map<String, Object> createAction(String action, String stockCode, String stockName,
                                              int quantity, BigDecimal price, LocalDateTime time) {
        Map<String, Object> act = new HashMap<>();
        act.put("action", action);
        act.put("stockCode", stockCode);
        act.put("stockName", stockName);
        act.put("quantity", quantity);
        act.put("price", price);
        act.put("time", time.toString());
        return act;
    }
}
