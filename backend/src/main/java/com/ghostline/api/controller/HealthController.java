package com.ghostline.api.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
public class HealthController {

    @GetMapping("/")
    public Map<String, Object> root() {
        return Map.of(
            "service", "ghost-line-api",
            "status", "ok",
            "message", "feel without faces"
        );
    }
}
