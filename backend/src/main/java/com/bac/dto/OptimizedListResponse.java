package com.bac.dto;

import lombok.*;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OptimizedListResponse {
    private String bestMarketId;
    private String bestMarketName;
    private BigDecimal bestTotal;
    private String secondMarketName;
    private BigDecimal secondTotal;
    private BigDecimal savings;
    private double matchPercentage;
    private Map<String, List<Map<String, Object>>> itemsByMarket;
}