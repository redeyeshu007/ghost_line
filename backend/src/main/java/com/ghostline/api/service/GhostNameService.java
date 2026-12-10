package com.ghostline.api.service;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class GhostNameService {

    private static final List<String> A = List.of(
            "silent", "soft", "quiet", "pale", "still", "lone", "velvet", "glass",
            "muted", "hollow", "amber", "ashen", "linen", "pearl", "dusk"
    );
    private static final List<String> B = List.of(
            "moth", "echo", "drift", "star", "ash", "tide", "ghost", "haze",
            "mist", "tone", "thread", "lull", "veil", "spire", "ember"
    );

    public String generate() {
        ThreadLocalRandom r = ThreadLocalRandom.current();
        return A.get(r.nextInt(A.size())) + "-" +
               B.get(r.nextInt(B.size())) + "-" +
               (10 + r.nextInt(90));
    }

    public String sanitize(String handle) {
        if (handle == null) return generate();
        String s = handle.trim().toLowerCase().replaceAll("[^a-z0-9_-]", "");
        if (s.length() < 3 || s.length() > 28) return generate();
        return s;
    }
}
