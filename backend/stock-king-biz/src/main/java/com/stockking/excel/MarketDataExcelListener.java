package com.stockking.excel;

import com.alibaba.excel.context.AnalysisContext;
import com.alibaba.excel.read.listener.ReadListener;
import com.stockking.entity.MarketData;
import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Data
public class MarketDataExcelListener implements ReadListener<MarketData> {
    private List<MarketData> dataList = new ArrayList<>();

    @Override
    public void invoke(MarketData data, AnalysisContext context) {
        dataList.add(data);
    }

    @Override
    public void doAfterAllAnalysed(AnalysisContext context) {
        // 数据解析完成
    }

    public List<MarketData> getDataList() {
        return dataList;
    }
}