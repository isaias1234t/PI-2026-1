package com.bac.service;

import com.bac.entity.*;
import com.bac.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;
    private final PriceHistoryRepository priceHistoryRepository;
    private final NotificationRepository notificationRepository;
    private final MongoTemplate mongoTemplate;

    public List<Product> advancedSearch(String q, String categoryId, String supermarketId, BigDecimal minPrice, BigDecimal maxPrice) {
        Query query = new Query();
        if (q != null && !q.isBlank()) {
            query.addCriteria(Criteria.where("name").regex(q, "i"));
        }
        if (categoryId != null && !categoryId.isBlank()) {
            query.addCriteria(Criteria.where("categoryId").is(categoryId));
        }
        if (supermarketId != null && !supermarketId.isBlank()) {
            query.addCriteria(Criteria.where("supermarketId").is(supermarketId));
        }
        if (minPrice != null || maxPrice != null) {
            Criteria priceCriteria = Criteria.where("price");
            if (minPrice != null) priceCriteria.gte(minPrice);
            if (maxPrice != null) priceCriteria.lte(maxPrice);
            query.addCriteria(priceCriteria);
        }
        query.addCriteria(Criteria.where("active").is(true));
        return mongoTemplate.find(query, Product.class);
    }

    public Product saveOrUpdate(Product product) {
        if (product.getId() != null) {
            Product old = productRepository.findById(product.getId()).orElse(null);
            if (old != null && old.getPrice().compareTo(product.getPrice()) != 0) {
                priceHistoryRepository.save(PriceHistory.builder()
                        .productId(product.getId())
                        .oldPrice(old.getPrice())
                        .newPrice(product.getPrice())
                        .changedAt(LocalDateTime.now()).build());

                if (product.getPrice().compareTo(old.getPrice()) < 0) {
                    notificationRepository.save(Notification.builder()
                            .message("O item '" + product.getName() + "' baixou de preço para R$ " + product.getPrice() + "!")
                            .read(false)
                            .createdAt(LocalDateTime.now()).build());
                }
            }
        }
        product.setUpdatedAt(LocalDateTime.now());
        return productRepository.save(product);
    }

    public Map<String, Object> getProductDetailsWithHistory(String id) {
        Product p = productRepository.findById(id).orElseThrow(() -> new RuntimeException("Produto inexistente"));
        List<PriceHistory> history = priceHistoryRepository.findByProductIdOrderByChangedAtDesc(id);

        String varianceText = "Estável";
        if (!history.isEmpty()) {
            BigDecimal oldP = history.get(0).getOldPrice();
            BigDecimal newP = history.get(0).getNewPrice();
            double drop = ((oldP.doubleValue() - newP.doubleValue()) / oldP.doubleValue()) * 100;
            if (drop > 0) varianceText = String.format("↓ caiu %.0f%%", drop);
            else if (drop < 0) varianceText = String.format("↑ subiu %.0f%%", Math.abs(drop));
        }

        Map<String, Object> res = new HashMap<>();
        res.put("product", p);
        res.put("history", history);
        res.put("variance", varianceText);
        return res;
    }
}