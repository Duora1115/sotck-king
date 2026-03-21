package com.stockking.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.stockking.entity.MarketData;
import com.stockking.mapper.MarketDataMapper;
import org.springframework.stereotype.Service;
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