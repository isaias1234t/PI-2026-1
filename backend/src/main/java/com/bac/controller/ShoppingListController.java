package com.bac.controller;

import com.bac.dto.OptimizedListResponse;
import com.bac.entity.ShoppingList;
import com.bac.repository.ShoppingListRepository;
import com.bac.service.ShoppingListService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/lists")
@RequiredArgsConstructor
public class ShoppingListController {
    private final ShoppingListRepository repo;
    private final ShoppingListService service;

    @PostMapping
    public ShoppingList save(@RequestBody ShoppingList l) {
        return repo.save(l);
    }

    @GetMapping("/user/{userId}")
    public List<ShoppingList> getByUid(@PathVariable String userId) {
        return repo.findByUserId(userId);
    }

    @GetMapping("/{id}/optimize")
    public OptimizedListResponse optimize(@PathVariable String id) {
        return service.optimizeList(id);
    }
}