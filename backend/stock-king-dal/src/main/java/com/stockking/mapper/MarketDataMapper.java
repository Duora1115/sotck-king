package com.stockking.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.stockking.entity.MarketData;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface MarketDataMapper extends BaseMapper<MarketData> {
}