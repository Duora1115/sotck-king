package com.stockking.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.stockking.entity.Position;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface PositionMapper extends BaseMapper<Position> {
}