package com.bac.controller;

import com.bac.dto.AuthResponse;
import com.bac.dto.LoginRequest;
import com.bac.dto.RegisterRequest;
import com.bac.service.AuthService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {
    private final AuthService service;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> reg(@RequestBody RegisterRequest r) {
        return ResponseEntity.ok(service.register(r));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> log(@RequestBody LoginRequest l) {
        return ResponseEntity.ok(service.authenticate(l));
    }
}