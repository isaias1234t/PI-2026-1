package com.bac.service;

import com.bac.dto.*;
import com.bac.entity.User;
import com.bac.enums.Role;
import com.bac.repository.UserRepository;
import com.bac.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse register(RegisterRequest dto) {
        Role targetRole = dto.getRole() != null ? Role.valueOf(dto.getRole()) : Role.ROLE_USER;
        User user = User.builder()
                .name(dto.getName())
                .email(dto.getEmail())
                .password(passwordEncoder.encode(dto.getPassword()))
                .role(targetRole)
                .active(true)
                .cnpj(dto.getCnpj())
                .phone(dto.getPhone())
                .address(dto.getAddress())
                .createdAt(LocalDateTime.now())
                .build();
        userRepository.save(user);
        return authenticate(new LoginRequest(dto.getEmail(), dto.getPassword()));
    }

    public AuthResponse authenticate(LoginRequest dto) {
        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("Credenciais inválidas"));
        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Credenciais inválidas");
        }
        String token = jwtService.generateToken(user.getEmail());
        return AuthResponse.builder()
                .token(token)
                .email(user.getEmail())
                .role(user.getRole().name())
                .name(user.getName())
                .id(user.getId())
                .build();
    }
}