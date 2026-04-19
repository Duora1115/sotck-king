package com.stockking.controller;

import com.alibaba.excel.EasyExcel;
import com.stockking.entity.TradeRecord;
import com.stockking.excel.TradeRecordExcelListener;
import com.stockking.service.TradeRecordService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/trades")
public class TradeRecordController {

    @Autowired
    private TradeRecordService tradeRecordService;

    @GetMapping("/list")
    public List<TradeRecord> list(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @RequestParam(required = false) String stockCode) {
        if (stockCode != null) {
            return tradeRecordService.listByStockCode(stockCode);
        }
        if (startDate != null && endDate != null) {
            return tradeRecordService.listByDateRange(startDate, endDate);
        }
        return tradeRecordService.listAll();
    }

    @GetMapping("/stats")
    public Map<String, Object> stats() {
        return tradeRecordService.getMonthlyStats();
    }

    @DeleteMapping("/clear")
    public boolean clear() {
        return tradeRecordService.clearAll();
    }

    @PostMapping("/upload")
    public String uploadTrades(@RequestParam("file") MultipartFile file) throws Exception {
        TradeRecordExcelListener listener = new TradeRecordExcelListener();
        EasyExcel.read(file.getInputStream(), TradeRecord.class, listener).sheet().doRead();
        List<TradeRecord> dataList = listener.getDataList();

        for (TradeRecord record : dataList) {
            tradeRecordService.save(record);
        }
        return "success: " + dataList.size() + " records imported";
    }
}