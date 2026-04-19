package com.stockking.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.stockking.entity.Position;
import com.stockking.mapper.PositionMapper;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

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

    // 获取资产分布（饼图数据）
    public List<Map<String, Object>> getAllocation() {
        List<Position> positions = this.list();
        return positions.stream()
            .map(p -> {
                Map<String, Object> item = new HashMap<>();
                item.put("name", p.getStockCode());
                item.put("value", p.getMarketValue() != null ? p.getMarketValue() : 0);
                return item;
            })
            .collect(Collectors.toList());
    }

    // 获取核心指标
    public Map<String, Object> getMetrics() {
        List<Position> positions = this.list();

        double totalMarketValue = positions.stream()
            .mapToDouble(p -> p.getMarketValue() != null ? p.getMarketValue().doubleValue() : 0)
            .sum();

        double totalCost = positions.stream()
            .mapToDouble(p -> p.getCost() != null ? p.getCost().doubleValue() : 0)
            .sum();

        // 仓位利用率（假设总资金100万）
        double totalCapital = 1000000;
        double positionUtilization = totalCapital > 0 ? (totalMarketValue / totalCapital) * 100 : 0;

        // 获取所有交易记录计算最大回撤和夏普比率
        double maxDrawdown = 0; // Mock数据
        double sharpeRatio = 0; // Mock数据

        Map<String, Object> metrics = new HashMap<>();
        metrics.put("positionUtilization", Math.round(positionUtilization * 100) / 100.0);
        metrics.put("totalMarketValue", totalMarketValue);
        metrics.put("totalCost", totalCost);
        metrics.put("totalProfit", totalMarketValue - totalCost);
        metrics.put("maxDrawdown", maxDrawdown);
        metrics.put("sharpeRatio", sharpeRatio);
        metrics.put("positionCount", positions.size());

        return metrics;
    }
}