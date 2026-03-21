package com.stockking.controller;

import com.alibaba.excel.EasyExcel;
import com.stockking.entity.MarketData;
import com.stockking.excel.MarketDataExcelListener;
import com.stockking.service.MarketDataService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;

@RestController
@RequestMapping("/api/market")
public class MarketDataController {

    @Autowired
    private MarketDataService marketDataService;

    @GetMapping("/list")
    public List<MarketData> list(@RequestParam String stockCode) {
        return marketDataService.listByStockCode(stockCode);
    }

    @GetMapping("/latest")
    public MarketData latest(@RequestParam String stockCode) {
        return marketDataService.getLatestByStockCode(stockCode);
    }

    @DeleteMapping("/clear")
    public boolean clear() {
        return marketDataService.clearAll();
    }

    @PostMapping("/upload")
    public String uploadMarketData(@RequestParam("file") MultipartFile file) throws Exception {
        MarketDataExcelListener listener = new MarketDataExcelListener();
        EasyExcel.read(file.getInputStream(), MarketData.class, listener).sheet().doRead();
        List<MarketData> dataList = listener.getDataList();

        for (MarketData data : dataList) {
            marketDataService.save(data);
        }
        return "success: " + dataList.size() + " records imported";
    }
}