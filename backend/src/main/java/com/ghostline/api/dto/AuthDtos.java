package com.ghostline.api.dto;

import jakarta.validation.constraints.Size;

public class AuthDtos {

    public record AnonymousLoginRequest(
            @Size(max = 32) String handle
    ) {}

    public record AnonymousLoginResponse(
            String token,
            String anonId,
            String handle
    ) {}
}
