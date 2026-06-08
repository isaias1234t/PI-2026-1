package com.bac.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document(collection = "products")
public class Product {
    @Id
    private String id;
    @Indexed
    private String name;
    private String description;
    private String imageUrl;
    @Indexed
    private String categoryId;
    @Indexed
    private String supermarketId;
    private String supermarketName;
    private BigDecimal price;
    private Integer stock;
    private Boolean active;
    private LocalDateTime updatedAt;
}