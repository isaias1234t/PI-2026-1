package com.bac.controller;

import com.bac.dto.MarketMetrics;
import com.bac.entity.Product;
import com.bac.repository.PriceHistoryRepository;
import com.bac.repository.ProductRepository;
import com.bac.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/market")
@RequiredArgsConstructor
public class MarketController {
    private final ProductService productService;
    private final ProductRepository productRepository;
    private final PriceHistoryRepository priceHistoryRepository;

    @PostMapping("/products")
    public Product create(@RequestBody Product p) {
        return productService.saveOrUpdate(p);
    }

    @PutMapping("/products/{id}")
    public Product update(@PathVariable String id, @RequestBody Product p) {
        p.setId(id);
        return productService.saveOrUpdate(p);
    }

    @DeleteMapping("/products/{id}")
    public void delete(@PathVariable String id) {
        productRepository.deleteById(id);
    }

    @GetMapping("/{marketId}/metrics")
    public MarketMetrics getMetrics(@PathVariable String marketId) {
        List<Product> prods = productRepository.findBySupermarketId(marketId);
        long out = prods.stream().filter(p -> p.getStock() <= 0).count();
        return MarketMetrics.builder()
                .totalProducts(prods.size())
                .outOfStock(out)
                .recentPriceChanges(new ArrayList<>())
                .build();
    }
}