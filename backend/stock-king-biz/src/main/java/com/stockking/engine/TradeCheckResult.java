package com.stockking.engine;

import java.util.List;

public class TradeCheckResult {
    private String stockCode;
    private String stockName;
    private int totalScore;
    private String rating;
    private String ratingDescription;
    private List<RuleCheckResult> technicalChecks;
    private List<RuleCheckResult> fundamentalChecks;
    private List<RuleCheckResult> riskWarnings;
    private String summary;
    private boolean canBuy;

    public static final String[][] RATING_LEVELS = {
        {"90-100", "★★★★★", "强烈推荐买入"},
        {"70-89", "★★★★", "建议买入"},
        {"50-69", "★★★", "谨慎操作"},
        {"30-49", "★★", "不建议买入"},
        {"0-29", "★", "禁止买入"}
    };

    public String getStockCode() { return stockCode; }
    public void setStockCode(String stockCode) { this.stockCode = stockCode; }

    public String getStockName() { return stockName; }
    public void setStockName(String stockName) { this.stockName = stockName; }

    public int getTotalScore() { return totalScore; }
    public void setTotalScore(int totalScore) { this.totalScore = totalScore; }

    public String getRating() { return rating; }
    public void setRating(String rating) { this.rating = rating; }

    public String getRatingDescription() { return ratingDescription; }
    public void setRatingDescription(String ratingDescription) { this.ratingDescription = ratingDescription; }

    public List<RuleCheckResult> getTechnicalChecks() { return technicalChecks; }
    public void setTechnicalChecks(List<RuleCheckResult> technicalChecks) { this.technicalChecks = technicalChecks; }

    public List<RuleCheckResult> getFundamentalChecks() { return fundamentalChecks; }
    public void setFundamentalChecks(List<RuleCheckResult> fundamentalChecks) { this.fundamentalChecks = fundamentalChecks; }

    public List<RuleCheckResult> getRiskWarnings() { return riskWarnings; }
    public void setRiskWarnings(List<RuleCheckResult> riskWarnings) { this.riskWarnings = riskWarnings; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public boolean isCanBuy() { return canBuy; }
    public void setCanBuy(boolean canBuy) { this.canBuy = canBuy; }

    public static String calculateRating(int score) {
        for (String[] level : RATING_LEVELS) {
            String[] range = level[0].split("-");
            if (score >= Integer.parseInt(range[0]) && score <= Integer.parseInt(range[1])) {
                return level[1];
            }
        }
        return "★";
    }

    public static String getRatingDescription(int score) {
        for (String[] level : RATING_LEVELS) {
            String[] range = level[0].split("-");
            if (score >= Integer.parseInt(range[0]) && score <= Integer.parseInt(range[1])) {
                return level[2];
            }
        }
        return "禁止买入";
    }
}