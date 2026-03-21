package com.stockking.excel;

import com.alibaba.excel.context.AnalysisContext;
import com.alibaba.excel.read.listener.ReadListener;
import com.stockking.entity.TradeRecord;
import lombok.Data;
import java.util.ArrayList;
import java.util.List;

@Data
public class TradeRecordExcelListener implements ReadListener<TradeRecord> {
    private List<TradeRecord> dataList = new ArrayList<>();

    @Override
    public void invoke(TradeRecord data, AnalysisContext context) {
        dataList.add(data);
    }

    @Override
    public void doAfterAllAnalysed(AnalysisContext context) {
        // 数据解析完成
    }

    public List<TradeRecord> getDataList() {
        return dataList;
    }
}