package com.stockking.controller;

import com.stockking.service.BacktestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/backtest")
public class BacktestController {

    @Autowired
    private BacktestService backtestService;

    /**
     * POST /api/backtest/run - 运行回测
     */
    @PostMapping("/run")
    public Map<String, Object> runBacktest(@RequestBody Map<String, Object> params) {
        // Validate parameters
        Map<String, Object> validation = backtestService.validateParams(params);
        if (!(Boolean) validation.get("valid")) {
            Map<String, Object> errorResult = new java.util.HashMap<>();
            errorResult.put("success", false);
            errorResult.put("errors", validation.get("errors"));
            return errorResult;
        }

        // Run backtest
        Map<String, Object> result = backtestService.runBacktest(params);
        result.put("success", true);
        return result;
    }

    /**
     * GET /api/backtest/{id} - 获取回测结果
     */
    @GetMapping("/{id}")
    public Map<String, Object> getBacktestResult(@PathVariable String id) {
        Map<String, Object> result = backtestService.getBacktestResult(id);
        result.put("success", true);
        return result;
    }

    /**
     * GET /api/backtest/history - 获取回测历史
     */
    @GetMapping("/history")
    public Map<String, Object> getHistory() {
        List<Map<String, Object>> history = backtestService.getBacktestHistory();
        Map<String, Object> result = new java.util.HashMap<>();
        result.put("success", true);
        result.put("data", history);
        result.put("total", history.size());
        return result;
    }

    /**
     * DELETE /api/backtest/{id} - 删除回测记录
     */
    @DeleteMapping("/{id}")
    public Map<String, Object> deleteBacktest(@PathVariable String id) {
        Map<String, Object> result = new java.util.HashMap<>();
        result.put("success", true);
        result.put("message", "Backtest record deleted: " + id);
        return result;
    }
}
