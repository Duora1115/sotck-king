package com.stockking.controller;

import com.alibaba.excel.EasyExcel;
import com.stockking.entity.Position;
import com.stockking.excel.PositionExcelListener;
import com.stockking.service.PositionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/positions")
public class PositionController {

    @Autowired
    private PositionService positionService;

    @GetMapping("/list")
    public List<Position> list() {
        return positionService.listAll();
    }

    @GetMapping("/allocation")
    public List<Map<String, Object>> allocation() {
        return positionService.getAllocation();
    }

    @GetMapping("/metrics")
    public Map<String, Object> metrics() {
        return positionService.getMetrics();
    }

    @PostMapping("/save")
    public boolean save(@RequestBody Position position) {
        return positionService.savePosition(position);
    }

    @DeleteMapping("/{id}")
    public boolean delete(@PathVariable Long id) {
        return positionService.deletePosition(id);
    }

    @DeleteMapping("/clear")
    public boolean clear() {
        return positionService.clearAll();
    }

    @PostMapping("/upload")
    public String uploadPosition(@RequestParam("file") MultipartFile file) throws Exception {
        PositionExcelListener listener = new PositionExcelListener();
        EasyExcel.read(file.getInputStream(), Position.class, listener).sheet().doRead();
        List<Position> dataList = listener.getDataList();

        for (Position position : dataList) {
            positionService.savePosition(position);
        }
        return "success: " + dataList.size() + " records imported";
    }
}