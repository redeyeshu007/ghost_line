package com.ghostline.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/rooms")
public class RoomController {

    @GetMapping
    public List<Map<String, Object>> list() {
        return List.of(
            Map.of("id", "rain", "name", "Rain Room", "emotion", "sad"),
            Map.of("id", "forest", "name", "Calm Forest", "emotion", "calm"),
            Map.of("id", "void", "name", "Void Room", "emotion", "lonely"),
            Map.of("id", "neon", "name", "Neon Motivation", "emotion", "motivated"),
            Map.of("id", "sunrise", "name", "Sunrise Garden", "emotion", "happy"),
            Map.of("id", "static", "name", "White Static", "emotion", "anxiety")
        );
    }
}
