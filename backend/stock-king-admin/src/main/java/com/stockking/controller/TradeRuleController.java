package com.stockking.controller;

import com.stockking.entity.TradeRule;
import com.stockking.service.TradeRuleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rules")
public class TradeRuleController {

    @Autowired
    private TradeRuleService tradeRuleService;

    /**
     * GET /api/rules - 获取规则列表
     */
    @GetMapping
    public List<TradeRule> list(@RequestParam(required = false) String ruleType) {
        if (ruleType != null) {
            return tradeRuleService.listByType(ruleType);
        }
        return tradeRuleService.listAll();
    }

    /**
     * POST /api/rules - 创建规则
     */
    @PostMapping
    public Map<String, Object> create(@RequestBody TradeRule rule) {
        Map<String, Object> result = new HashMap<>();
        rule.setId(null);
        boolean success = tradeRuleService.saveRule(rule);
        result.put("success", success);
        result.put("data", rule);
        return result;
    }

    /**
     * PUT /api/rules/{id} - 更新规则
     */
    @PutMapping("/{id}")
    public Map<String, Object> update(@PathVariable Long id, @RequestBody TradeRule rule) {
        Map<String, Object> result = new HashMap<>();
        rule.setId(id);
        boolean success = tradeRuleService.updateRule(rule);
        result.put("success", success);
        return result;
    }

    /**
     * DELETE /api/rules/{id} - 删除规则
     */
    @DeleteMapping("/{id}")
    public Map<String, Object> delete(@PathVariable Long id) {
        Map<String, Object> result = new HashMap<>();
        result.put("success", tradeRuleService.deleteRule(id));
        return result;
    }

    @PostMapping("/toggle")
    public Map<String, Object> toggle(@RequestParam Long id, @RequestParam boolean enabled) {
        Map<String, Object> result = new HashMap<>();
        result.put("success", tradeRuleService.toggleEnabled(id, enabled));
        return result;
    }
}