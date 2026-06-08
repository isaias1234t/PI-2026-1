package com.bac.entity;

import lombok.*;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
public class ShoppingItem {
    private String productId;
    private Integer quantity;
}