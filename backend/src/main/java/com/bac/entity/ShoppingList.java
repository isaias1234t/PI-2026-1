package com.bac.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document(collection = "shopping_lists")
public class ShoppingList {
    @Id
    private String id;
    @Indexed
    private String userId;
    private String name;
    private List<ShoppingItem> items;
}