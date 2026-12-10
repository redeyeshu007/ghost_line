package com.ghostline.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class EmotionDtos {

    public record DetectRequest(
            @NotBlank @Size(max = 500) String text
    ) {}

    public record DetectResponse(
            String primary,
            String secondary,
            double confidence,
            String source
    ) {}
}
