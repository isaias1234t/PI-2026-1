package com.bac.dto;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String cnpj;
    private String phone;
    private String address;
    private String role;
}