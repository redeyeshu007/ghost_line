package com.ghostline.api.controller;

import com.ghostline.api.dto.AuthDtos.AnonymousLoginRequest;
import com.ghostline.api.dto.AuthDtos.AnonymousLoginResponse;
import com.ghostline.api.security.JwtService;
import com.ghostline.api.service.GhostNameService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final JwtService jwt;
    private final GhostNameService names;

    public AuthController(JwtService jwt, GhostNameService names) {
        this.jwt = jwt;
        this.names = names;
    }

    @PostMapping("/anonymous")
    public AnonymousLoginResponse anonymous(@Valid @RequestBody(required = false) AnonymousLoginRequest req) {
        String handle = names.sanitize(req == null ? null : req.handle());
        String anonId = UUID.randomUUID().toString();
        String token = jwt.issue(anonId, handle);
        return new AnonymousLoginResponse(token, anonId, handle);
    }
}
