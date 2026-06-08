package com.bac.dto;

import lombok.*;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AdminMetrics {
    private long totalUsers;
    private long totalMarkets;
    private long totalProducts;
    private Map<String, Long> productsByCategory;
}