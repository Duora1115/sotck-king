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