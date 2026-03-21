package com.stockking.engine;

import lombok.Data;

@Data
public class RuleCheckResult {
    private String ruleName;
    private String description;
    private boolean passed;
    private String message;

    public static RuleCheckResult pass(String name, String desc, String msg) {
        RuleCheckResult result = new RuleCheckResult();
        result.setRuleName(name);
        result.setDescription(desc);
        result.setPassed(true);
        result.setMessage(msg);
        return result;
    }

    public static RuleCheckResult fail(String name, String desc, String msg) {
        RuleCheckResult result = new RuleCheckResult();
        result.setRuleName(name);
        result.setDescription(desc);
        result.setPassed(false);
        result.setMessage(msg);
        return result;
    }
}