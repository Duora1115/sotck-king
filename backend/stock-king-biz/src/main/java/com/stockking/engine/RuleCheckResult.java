package com.stockking.engine;

import lombok.Data;

@Data
public class RuleCheckResult {
    private String ruleName;
    private String description;
    private boolean passed;
    private String message;

    private boolean isPassed;
    private String getRuleName;
    private String getDescription;

    public boolean isPassed() {
        return passed;
    }

    public void setPassed(boolean passed) {
        this.passed = passed;
    }

    public String getRuleName() {
        return ruleName;
    }

    public void setRuleName(String ruleName) {
        this.ruleName = ruleName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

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