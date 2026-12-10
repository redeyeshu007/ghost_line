package com.ghostline.api.controller;

import com.ghostline.api.dto.FeedDtos.FeedResponse;
import com.ghostline.api.dto.FeedDtos.PostDto;
import com.ghostline.api.dto.FeedDtos.PostRequest;
import com.ghostline.api.service.FeedService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/feed")
public class FeedController {

    private final FeedService feed;

    public FeedController(FeedService feed) {
        this.feed = feed;
    }

    @GetMapping
    public FeedResponse list(@RequestParam(defaultValue = "30") int limit) {
        return new FeedResponse(feed.list(limit));
    }

    @PostMapping
    public PostDto create(@Valid @RequestBody PostRequest req) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String anonId = auth != null ? (String) auth.getPrincipal() : null;
        return feed.create(req, anonId);
    }
}
