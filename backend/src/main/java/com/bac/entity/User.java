package com.bac.entity;

import com.bac.enums.Role;
import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Getter @Setter @Builder @NoArgsConstructor @AllArgsConstructor
@Document(collection = "users")
public class User {
    @Id
    private String id;
    private String name;
    @Indexed(unique = true)
    private String email;
    private String password;
    private Role role;
    private Boolean active;
    private LocalDateTime createdAt;

    // Campos complementares para perfil Supermercado (Unificados para performance)
    private String cnpj;
    private String phone;
    private String address;
}