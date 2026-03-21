package com.stockking.controller;

import com.stockking.entity.TradeRule;
import com.stockking.service.TradeRuleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rule")
public class TradeRuleController {

    @Autowired
    private TradeRuleService tradeRuleService;

    @GetMapping("/list")
    public List<TradeRule> list(@RequestParam(required = false) String ruleType) {
        if (ruleType != null) {
            return tradeRuleService.listByType(ruleType);
        }
        return tradeRuleService.listAll();
    }

    @PostMapping("/save")
    public boolean save(@RequestBody TradeRule rule) {
        return tradeRuleService.saveRule(rule);
    }

    @DeleteMapping("/{id}")
    public boolean delete(@PathVariable Long id) {
        return tradeRuleService.deleteRule(id);
    }

    @PostMapping("/toggle")
    public Map<String, Object> toggle(@RequestParam Long id, @RequestParam boolean enabled) {
        Map<String, Object> result = new HashMap<>();
        result.put("success", tradeRuleService.toggleEnabled(id, enabled));
        return result;
    }
}