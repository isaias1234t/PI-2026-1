package com.bac.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document(collection = "favorites")
public class Favorite {
    @Id
    private String id;
    @Indexed
    private String userId;
    private String targetId; // Pode ser id de produto ou de mercado
    private String type; // "PRODUCT" ou "MARKET"
}