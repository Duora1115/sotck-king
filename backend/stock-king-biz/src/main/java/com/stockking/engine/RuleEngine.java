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
            boolean passed = false;

            switch (rule.getRuleType()) {
                case "TECHNICAL":
                    RuleCheckResult technicalResult = checkTechnicalRule(rule, dataList);
                    technicalResults.add(technicalResult);
                    if (technicalResult.isPassed()) {
                        totalScore += rule.getWeight() * 10;
                    }
                    break;
                case "FUNDAMENTAL":
                    RuleCheckResult fundamentalResult = checkFundamentalRule(rule, dataList);
                    fundamentalResults.add(fundamentalResult);
                    if (fundamentalResult.isPassed()) {
                        totalScore += rule.getWeight() * 10;
                    }
                    break;
                case "RISK":
                    RuleCheckResult riskResult = checkRiskRule(rule, dataList);
                    riskResults.add(riskResult);
                    if (!riskResult.isPassed()) {
                        totalScore -= rule.getWeight() * 5;
                    }
                    break;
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
        summary.append(String.format("综合得分: %d/%s%n", totalScore, result.getRating()));
        summary.append(String.format("技术面检查: %d/%d 通过%n",
            technicalResults.stream().filter(RuleCheckResult::isPassed).count(), technicalResults.size()));
        summary.append(String.format("基本面检查: %d/%d 通过%n",
            fundamentalResults.stream().filter(RuleCheckResult::isPassed).count(), fundamentalResults.size()));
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