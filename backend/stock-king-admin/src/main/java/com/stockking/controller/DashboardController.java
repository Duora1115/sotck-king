package com.stockking.controller;

import com.stockking.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    @Autowired
    private DashboardService dashboardService;

    /**
     * Get dashboard summary: total assets, monthly profit, active positions, military rules
     */
    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        return dashboardService.getSummary();
    }

    /**
     * Get equity curve data
     */
    @GetMapping("/equity-curve")
    public List<Map<String, Object>> getEquityCurve() {
        return dashboardService.getEquityCurve();
    }

    /**
     * Get recent actions
     */
    @GetMapping("/recent-actions")
    public List<Map<String, Object>> getRecentActions() {
        return dashboardService.getRecentActions();
    }
}
