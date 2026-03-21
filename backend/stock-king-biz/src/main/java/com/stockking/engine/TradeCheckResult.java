package com.stockking.engine;

import lombok.Data;
import java.util.List;

@Data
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