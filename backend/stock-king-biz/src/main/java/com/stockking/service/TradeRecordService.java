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