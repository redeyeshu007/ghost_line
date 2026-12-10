package com.ghostline.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.List;

public class FeedDtos {

    public record PostRequest(
            @NotBlank @Size(max = 280) String body,
            String emotion
    ) {}

    public record FeedResponse(List<PostDto> posts) {}

    public record PostDto(
            String id,
            String body,
            String emotion,
            long likes,
            long replies,
            long createdAt
    ) {}
}
