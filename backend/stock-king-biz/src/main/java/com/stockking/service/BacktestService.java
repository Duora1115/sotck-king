package com.stockking.service;

import com.stockking.entity.MarketData;
import com.stockking.entity.Position;
import com.stockking.entity.TradeRecord;
import com.stockking.entity.TradeRule;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class BacktestService {

    /**
     * Run backtest with given parameters
     * Returns mock data for now
     */
    public Map<String, Object> runBacktest(Map<String, Object> params) {
        Map<String, Object> result = new HashMap<>();
        result.put("id", UUID.randomUUID().toString());
        result.put("status", "completed");
        result.put("startDate", params.getOrDefault("startDate", "2024-01-01"));
        result.put("endDate", params.getOrDefault("endDate", "2024-12-31"));
        result.put("initialCapital", params.getOrDefault("initialCapital", 1000000));
        result.put("createTime", LocalDateTime.now());

        // Mock backtest results
        Map<String, Object> summary = new HashMap<>();
        summary.put("finalCapital", 1250000);
        summary.put("totalReturn", 25.0);
        summary.put("annualReturn", 25.0);
        summary.put("maxDrawdown", 12.5);
        summary.put("winRate", 58.5);
        summary.put("totalTrades", 156);
        summary.put("profitFactor", 1.85);
        result.put("summary", summary);

        // Mock equity curve
        List<Map<String, Object>> equityCurve = new ArrayList<>();
        LocalDate startDate = LocalDate.now().minusMonths(12);
        for (int i = 0; i < 12; i++) {
            Map<String, Object> point = new HashMap<>();
            point.put("date", startDate.plusMonths(i).toString());
            point.put("value", 1000000 + (i * 20000) + (Math.random() * 50000));
            equityCurve.add(point);
        }
        result.put("equityCurve", equityCurve);

        // Mock trades
        List<Map<String, Object>> trades = new ArrayList<>();
        String[] symbols = {"600519", "000858", "601318", "600036", "000333"};
        Random random = new Random();
        for (int i = 0; i < 20; i++) {
            Map<String, Object> trade = new HashMap<>();
            trade.put("id", i + 1);
            trade.put("symbol", symbols[random.nextInt(symbols.length)]);
            trade.put("action", random.nextBoolean() ? "BUY" : "SELL");
            trade.put("price", 50 + random.nextDouble() * 150);
            trade.put("quantity", (random.nextInt(10) + 1) * 100);
            trade.put("date", startDate.plusDays(random.nextInt(365)).toString());
            trade.put("pnl", (random.nextDouble() - 0.4) * 10000);
            trades.add(trade);
        }
        result.put("trades", trades);

        return result;
    }

    /**
     * Get backtest result by ID
     */
    public Map<String, Object> getBacktestResult(String id) {
        Map<String, Object> result = new HashMap<>();
        result.put("id", id);
        result.put("status", "completed");

        Map<String, Object> summary = new HashMap<>();
        summary.put("finalCapital", 1250000);
        summary.put("totalReturn", 25.0);
        summary.put("annualReturn", 25.0);
        summary.put("maxDrawdown", 12.5);
        summary.put("winRate", 58.5);
        summary.put("totalTrades", 156);
        result.put("summary", summary);

        return result;
    }

    /**
     * Get backtest history
     */
    public List<Map<String, Object>> getBacktestHistory() {
        List<Map<String, Object>> history = new ArrayList<>();
        Random random = new Random();

        for (int i = 0; i < 10; i++) {
            Map<String, Object> item = new HashMap<>();
            item.put("id", UUID.randomUUID().toString());
            item.put("name", "Backtest " + (i + 1));
            item.put("startDate", "2024-0" + (i % 9 + 1) + "-01");
            item.put("endDate", "2024-12-31");
            item.put("initialCapital", 1000000);
            item.put("finalCapital", 1000000 + random.nextInt(500000));
            item.put("totalReturn", random.nextDouble() * 40 - 10);
            item.put("createTime", LocalDateTime.now().minusDays(i * 7));
            history.add(item);
        }

        return history;
    }

    /**
     * Validate backtest parameters
     */
    public Map<String, Object> validateParams(Map<String, Object> params) {
        Map<String, Object> result = new HashMap<>();
        Map<String, String> errors = new HashMap<>();

        if (!params.containsKey("startDate") || params.get("startDate") == null) {
            errors.put("startDate", "Start date is required");
        }
        if (!params.containsKey("endDate") || params.get("endDate") == null) {
            errors.put("endDate", "End date is required");
        }
        if (!params.containsKey("initialCapital")) {
            errors.put("initialCapital", "Initial capital is required");
        }

        result.put("valid", errors.isEmpty());
        result.put("errors", errors);
        return result;
    }
}
