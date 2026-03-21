package com.stockking.excel;

import com.alibaba.excel.context.AnalysisContext;
import com.alibaba.excel.read.listener.ReadListener;
import com.stockking.entity.Position;
import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Data
public class PositionExcelListener implements ReadListener<Position> {
    private List<Position> dataList = new ArrayList<>();

    @Override
    public void invoke(Position data, AnalysisContext context) {
        dataList.add(data);
    }

    @Override
    public void doAfterAllAnalysed(AnalysisContext context) {
        // 数据解析完成
    }

    public List<Position> getDataList() {
        return dataList;
    }
}