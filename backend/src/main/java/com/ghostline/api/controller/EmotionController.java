package com.ghostline.api.controller;

import com.ghostline.api.dto.EmotionDtos.DetectRequest;
import com.ghostline.api.dto.EmotionDtos.DetectResponse;
import com.ghostline.api.service.EmotionService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/emotion")
public class EmotionController {

    private final EmotionService emotion;

    public EmotionController(EmotionService emotion) {
        this.emotion = emotion;
    }

    @PostMapping("/detect")
    public DetectResponse detect(@Valid @RequestBody DetectRequest req) {
        return emotion.detect(req.text());
    }

    @GetMapping("/vocabulary")
    public List<String> vocabulary() {
        return emotion.vocabulary();
    }
}
