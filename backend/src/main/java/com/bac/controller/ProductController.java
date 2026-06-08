package com.bac.controller;

import com.bac.entity.Product;
import com.bac.entity.User;
import com.bac.enums.Role;
import com.bac.repository.ProductRepository;
import com.bac.repository.UserRepository;
import com.bac.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequiredArgsConstructor
public class ProductController {

    private final ProductRepository repo;
    private final ProductService service;
    private final UserRepository userRepository;

    @GetMapping("/products")
    public List<Product> getAll() {
        return repo.findAll();
    }

    @GetMapping("/products/{id}")
    public Map<String, Object> getById(@PathVariable String id) {
        return service.getProductDetailsWithHistory(id);
    }

    @GetMapping("/products/search")
    public List<Product> search(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String categoryId,
            @RequestParam(required = false) String supermarketId,
            @RequestParam(required = false) String market,
            @RequestParam(required = false) BigDecimal min,
            @RequestParam(required = false) BigDecimal max) {
        // aceita tanto ?supermarketId= quanto ?market= (compatibilidade frontend)
        String marketFilter = supermarketId != null ? supermarketId : market;
        return service.advancedSearch(q, categoryId, marketFilter, min, max);
    }

    // Endpoint público para listar supermercados (ROLE_MARKET)
    @GetMapping("/markets")
    public List<Map<String, String>> getMarkets() {
        return userRepository.findByRole(Role.ROLE_MARKET)
                .stream()
                .map(u -> Map.of(
                        "id", u.getId(),
                        "name", u.getName(),
                        "address", u.getAddress() != null ? u.getAddress() : ""
                ))
                .collect(Collectors.toList());
    }
}
