package com.healthcenter.booking.dto;

import java.util.HashMap;
import java.util.Map;

public class DashboardSummaryDto {

    private Map<String, Long> metrics = new HashMap<>();

    public DashboardSummaryDto() {
    }

    public DashboardSummaryDto(Map<String, Long> metrics) {
        this.metrics = metrics;
    }

    public Map<String, Long> getMetrics() {
        return metrics;
    }

    public void setMetrics(Map<String, Long> metrics) {
        this.metrics = metrics;
    }

    public void addMetric(String key, Long value) {
        this.metrics.put(key, value);
    }
}
