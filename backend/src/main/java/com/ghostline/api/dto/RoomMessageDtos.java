package com.ghostline.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.List;

public class RoomMessageDtos {

    public record SendRequest(
            @NotBlank @Size(max = 500) String body
    ) {}

    public record MessageDto(
            String id,
            String roomId,
            String body,
            String author,
            String emotion,
            long createdAt
    ) {}

    public record MessageListResponse(List<MessageDto> messages) {}
}
