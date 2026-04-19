package com.stockking.service;

import com.baomidou.mybatisplus.core.conditions.query.LambdaQueryWrapper;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.stockking.entity.TradeRule;
import com.stockking.mapper.TradeRuleMapper;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TradeRuleService extends ServiceImpl<TradeRuleMapper, TradeRule> {

    public List<TradeRule> listAll() {
        return this.list();
    }

    public List<TradeRule> listEnabled() {
        return this.list(new LambdaQueryWrapper<TradeRule>()
            .eq(TradeRule::getEnabled, 1));
    }

    public List<TradeRule> listByType(String ruleType) {
        return this.list(new LambdaQueryWrapper<TradeRule>()
            .eq(TradeRule::getRuleType, ruleType));
    }

    public boolean saveRule(TradeRule rule) {
        return this.saveOrUpdate(rule);
    }

    public boolean deleteRule(Long id) {
        return this.removeById(id);
    }

    public boolean updateRule(TradeRule rule) {
        return this.updateById(rule);
    }

    public TradeRule getRuleById(Long id) {
        return this.getById(id);
    }

    public boolean toggleEnabled(Long id, boolean enabled) {
        TradeRule rule = this.getById(id);
        if (rule != null) {
            rule.setEnabled(enabled ? 1 : 0);
            return this.updateById(rule);
        }
        return false;
    }
}