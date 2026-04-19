package com.stockking.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.stockking.entity.TradeRecord;
import com.stockking.mapper.TradeRecordMapper;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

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

    // 获取本月统计数据
    public Map<String, Object> getMonthlyStats() {
        LocalDate now = LocalDate.now();
        LocalDate startOfMonth = now.withDayOfMonth(1);
        LocalDate endOfMonth = now.withDayOfMonth(now.lengthOfMonth());

        List<TradeRecord> monthRecords = this.list(new LambdaQueryWrapper<TradeRecord>()
            .between(TradeRecord::getTradeDate, startOfMonth, endOfMonth)
            .orderByDesc(TradeRecord::getTradeDate));

        // 计算收益
        double totalProfit = monthRecords.stream()
            .mapToDouble(r -> r.getProfit() != null ? r.getProfit().doubleValue() : 0)
            .sum();

        // 计算胜率
        long winCount = monthRecords.stream()
            .filter(r -> r.getProfit() != null && r.getProfit().doubleValue() > 0)
            .count();
        double winRate = monthRecords.isEmpty() ? 0 : (double) winCount / monthRecords.size() * 100;

        // 计算盈亏比
        double totalWin = monthRecords.stream()
            .filter(r -> r.getProfit() != null && r.getProfit().doubleValue() > 0)
            .mapToDouble(r -> r.getProfit().doubleValue())
            .sum();
        double totalLoss = Math.abs(monthRecords.stream()
            .filter(r -> r.getProfit() != null && r.getProfit().doubleValue() < 0)
            .mapToDouble(r -> r.getProfit().doubleValue())
            .sum());
        double profitLossRatio = totalLoss > 0 ? totalWin / totalLoss : totalWin > 0 ? Double.POSITIVE_INFINITY : 0;

        // 找出最佳和最差交易
        TradeRecord bestTrade = monthRecords.stream()
            .filter(r -> r.getProfit() != null)
            .max((a, b) -> Double.compare(a.getProfit().doubleValue(), b.getProfit().doubleValue()))
            .orElse(null);

        TradeRecord worstTrade = monthRecords.stream()
            .filter(r -> r.getProfit() != null)
            .min((a, b) -> Double.compare(a.getProfit().doubleValue(), b.getProfit().doubleValue()))
            .orElse(null);

        Map<String, Object> stats = new HashMap<>();
        stats.put("monthProfit", totalProfit);
        stats.put("winRate", Math.round(winRate * 100) / 100.0);
        stats.put("profitLossRatio", Math.round(profitLossRatio * 100) / 100.0);
        stats.put("tradeCount", monthRecords.size());
        stats.put("bestTrade", bestTrade);
        stats.put("worstTrade", worstTrade);
        stats.put("currentMonth", now.getMonthValue());
        stats.put("currentYear", now.getYear());

        return stats;
    }
}