package com.ghostline.api.controller;

import com.ghostline.api.dto.RoomMessageDtos.MessageDto;
import com.ghostline.api.dto.RoomMessageDtos.MessageListResponse;
import com.ghostline.api.dto.RoomMessageDtos.SendRequest;
import com.ghostline.api.service.RoomMessageService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/rooms/{id}/messages")
public class RoomMessageController {

    private final RoomMessageService service;

    public RoomMessageController(RoomMessageService service) {
        this.service = service;
    }

    @GetMapping
    public ResponseEntity<MessageListResponse> list(
            @PathVariable("id") String id,
            @RequestParam(defaultValue = "50") int limit) {
        if (!service.isValidRoom(id)) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(new MessageListResponse(service.list(id, limit)));
    }

    @PostMapping
    public ResponseEntity<MessageDto> send(
            @PathVariable("id") String id,
            @Valid @RequestBody SendRequest req) {
        if (!service.isValidRoom(id)) return ResponseEntity.notFound().build();
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String anonId = auth != null ? (String) auth.getPrincipal() : null;
        String author = auth != null && auth.getDetails() instanceof String s ? s : "ghost";
        return ResponseEntity.ok(service.send(id, req, author, anonId));
    }
}
