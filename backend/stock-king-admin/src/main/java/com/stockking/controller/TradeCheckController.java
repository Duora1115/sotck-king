package com.stockking.controller;

import com.stockking.engine.TradeCheckResult;
import com.stockking.engine.RuleEngine;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/check")
public class TradeCheckController {

    @Autowired
    private RuleEngine ruleEngine;

    @PostMapping("/analyze")
    public Map<String, Object> analyze(@RequestBody Map<String, String> request) {
        String stockCode = request.get("stockCode");
        String stockName = request.get("stockName");

        Map<String, Object> result = new HashMap<>();

        TradeCheckResult checkResult = ruleEngine.check(stockCode, stockName);

        if (checkResult == null) {
            result.put("success", false);
            result.put("message", "未找到该股票的行情数据，请先导入历史行情");
            return result;
        }

        result.put("success", true);
        result.put("data", checkResult);
        return result;
    }
}