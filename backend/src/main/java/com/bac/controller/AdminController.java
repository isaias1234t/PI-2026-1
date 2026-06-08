package com.bac.controller;

import com.bac.dto.AdminMetrics;
import com.bac.entity.Category;
import com.bac.entity.User;
import com.bac.repository.CategoryRepository;
import com.bac.repository.ProductRepository;
import com.bac.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class AdminController {
    private final UserRepository userRepo;
    private final ProductRepository prodRepo;
    private final CategoryRepository catRepo;

    // Público - usado pela Home para filtrar categorias
    @GetMapping("/categories")
    public List<Category> getCategories() {
        return catRepo.findAll();
    }

    @GetMapping("/admin/metrics")
    public AdminMetrics getMetrics() {
        return AdminMetrics.builder()
                .totalUsers(userRepo.count())
                .totalProducts(prodRepo.count())
                .totalMarkets(userRepo.findByRole(com.bac.enums.Role.ROLE_MARKET).size())
                .productsByCategory(new HashMap<>())
                .build();
    }

    @GetMapping("/admin/users")
    public List<User> getUsers() {
        return userRepo.findAll();
    }

    @DeleteMapping("/admin/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable String id) {
        userRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/admin/categories")
    public Category createCat(@RequestBody Category c) {
        return catRepo.save(c);
    }
}
