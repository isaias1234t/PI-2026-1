package com.bac.service;

import com.bac.dto.OptimizedListResponse;
import com.bac.entity.*;
import com.bac.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.*;

@Service
@RequiredArgsConstructor
public class ShoppingListService {
    private final ShoppingListRepository shoppingListRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OptimizedListResponse optimizeList(String listId) {
        ShoppingList list = shoppingListRepository.findById(listId).orElseThrow();
        List<User> markets = userRepository.findByRole(com.bac.enums.Role.ROLE_MARKET);

        Map<String, BigDecimal> totalsByMarket = new HashMap<>();
        Map<String, Integer> matchCountByMarket = new HashMap<>();
        Map<String, List<Map<String, Object>>> detailsByMarket = new HashMap<>();

        for (User m : markets) {
            totalsByMarket.put(m.getId(), BigDecimal.ZERO);
            matchCountByMarket.put(m.getId(), 0);
            detailsByMarket.put(m.getId(), new ArrayList<>());
        }

        int totalRequestedItems = list.getItems().size();

        for (ShoppingItem item : list.getItems()) {
            Product refProduct = productRepository.findById(item.getProductId()).orElse(null);
            if (refProduct == null) continue;

            List<Product> equivalents = productRepository.findByNameContainingIgnoreCase(refProduct.getName());

            for (User m : markets) {
                Product match = equivalents.stream()
                        .filter(p -> p.getSupermarketId().equals(m.getId()))
                        .findFirst().orElse(null);

                if (match != null) {
                    BigDecimal itemTotal = match.getPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
                    totalsByMarket.put(m.getId(), totalsByMarket.get(m.getId()).add(itemTotal));
                    matchCountByMarket.put(m.getId(), matchCountByMarket.get(m.getId()) + 1);

                    Map<String, Object> itemDetails = new HashMap<>();
                    itemDetails.put("name", match.getName());
                    itemDetails.put("quantity", item.getQuantity());
                    itemDetails.put("unitPrice", match.getPrice());
                    itemDetails.put("totalPrice", itemTotal);
                    detailsByMarket.get(m.getId()).add(itemDetails);
                }
            }
        }

        List<Map.Entry<String, BigDecimal>> sortedMarkets = new ArrayList<>(totalsByMarket.entrySet().stream()
                .filter(e -> matchCountByMarket.get(e.getKey()) > 0).toList());

        sortedMarkets.sort(Map.Entry.comparingByValue());

        if (sortedMarkets.isEmpty()) {
            return OptimizedListResponse.builder().build();
        }

        String bestId = sortedMarkets.get(0).getKey();
        User bestMarket = userRepository.findById(bestId).orElse(null);

        String secondName = "N/A";
        BigDecimal secondTotal = BigDecimal.ZERO;
        if (sortedMarkets.size() > 1) {
            secondTotal = sortedMarkets.get(1).getValue();
            User secondMarket = userRepository.findById(sortedMarkets.get(1).getKey()).orElse(null);
            if (secondMarket != null) secondName = secondMarket.getName();
        }

        double pct = ((double) matchCountByMarket.get(bestId) / totalRequestedItems) * 100;

        return OptimizedListResponse.builder()
                .bestMarketId(bestId)
                .bestMarketName(bestMarket != null ? bestMarket.getName() : "Desconhecido")
                .bestTotal(sortedMarkets.get(0).getValue())
                .secondMarketName(secondName)
                .secondTotal(secondTotal)
                .savings(secondTotal.subtract(sortedMarkets.get(0).getValue()))
                .matchPercentage(pct)
                .itemsByMarket(detailsByMarket)
                .build();
    }
}