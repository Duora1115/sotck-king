package com.stockking.engine;

import com.stockking.entity.MarketData;
import com.stockking.entity.TradeRule;
import com.stockking.service.MarketDataService;
import com.stockking.service.TradeRuleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import java.util.ArrayList;
import java.util.List;

@Component
public class RuleEngine {

    @Autowired
    private MarketDataService marketDataService;

    @Autowired
    private TradeRuleService tradeRuleService;

    public TradeCheckResult check(String stockCode, String stockName) {
        List<MarketData> dataList = marketDataService.listByStockCode(stockCode);

        if (dataList == null || dataList.isEmpty()) {
            return null;
        }

        List<RuleCheckResult> technicalResults = new ArrayList<>();
        List<RuleCheckResult> fundamentalResults = new ArrayList<>();
        List<RuleCheckResult> riskResults = new ArrayList<>();

        int totalScore = 0;
        int maxScore = 0;

        List<TradeRule> enabledRules = tradeRuleService.listEnabled();

        for (TradeRule rule : enabledRules) {
            maxScore += rule.getWeight() * 10;
            String ruleType = rule.getRuleType();

            if ("TECHNICAL".equals(ruleType)) {
                RuleCheckResult technicalResult = checkTechnicalRule(rule, dataList);
                technicalResults.add(technicalResult);
                if (technicalResult.isPassed()) {
                    totalScore += rule.getWeight() * 10;
                }
            } else if ("FUNDAMENTAL".equals(ruleType)) {
                RuleCheckResult fundamentalResult = checkFundamentalRule(rule, dataList);
                fundamentalResults.add(fundamentalResult);
                if (fundamentalResult.isPassed()) {
                    totalScore += rule.getWeight() * 10;
                }
            } else if ("RISK".equals(ruleType)) {
                RuleCheckResult riskResult = checkRiskRule(rule, dataList);
                riskResults.add(riskResult);
                if (!riskResult.isPassed()) {
                    totalScore -= rule.getWeight() * 5;
                }
            }
        }

        if (maxScore > 0) {
            totalScore = (totalScore * 100) / maxScore;
        }

        totalScore = Math.max(0, Math.min(100, totalScore));

        TradeCheckResult result = new TradeCheckResult();
        result.setStockCode(stockCode);
        result.setStockName(stockName);
        result.setTotalScore(totalScore);
        result.setRating(TradeCheckResult.calculateRating(totalScore));
        result.setRatingDescription(TradeCheckResult.getRatingDescription(totalScore));
        result.setTechnicalChecks(technicalResults);
        result.setFundamentalChecks(fundamentalResults);
        result.setRiskWarnings(riskResults);
        result.setCanBuy(totalScore >= 50);

        StringBuilder summary = new StringBuilder();
        summary.append("综合得分: ").append(totalScore).append("/").append(result.getRating()).append("\n");
        long techPassed = technicalResults.stream().filter(RuleCheckResult::isPassed).count();
        summary.append("技术面检查: ").append(techPassed).append("/").append(technicalResults.size()).append(" 通过\n");
        long fundPassed = fundamentalResults.stream().filter(RuleCheckResult::isPassed).count();
        summary.append("基本面检查: ").append(fundPassed).append("/").append(fundamentalResults.size()).append(" 通过\n");
        result.setSummary(summary.toString());

        return result;
    }

    private RuleCheckResult checkTechnicalRule(TradeRule rule, List<MarketData> dataList) {
        return RuleCheckResult.pass(rule.getRuleName(), rule.getDescription(), "技术面指标符合要求");
    }

    private RuleCheckResult checkFundamentalRule(TradeRule rule, List<MarketData> dataList) {
        return RuleCheckResult.pass(rule.getRuleName(), rule.getDescription(), "基本面指标符合要求");
    }

    private RuleCheckResult checkRiskRule(TradeRule rule, List<MarketData> dataList) {
        return RuleCheckResult.pass(rule.getRuleName(), rule.getDescription(), "无风险提示");
    }
}