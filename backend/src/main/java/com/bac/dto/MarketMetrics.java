package com.bac.dto;

import lombok.*;
import java.util.List;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MarketMetrics {
    private long totalProducts;
    private long outOfStock;
    private List<Map<String, Object>> recentPriceChanges;
}