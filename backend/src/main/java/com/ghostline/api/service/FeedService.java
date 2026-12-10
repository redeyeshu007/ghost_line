package com.ghostline.api.service;

import com.ghostline.api.dto.FeedDtos.PostDto;
import com.ghostline.api.dto.FeedDtos.PostRequest;
import com.ghostline.api.model.Post;
import com.google.api.core.ApiFuture;
import com.google.cloud.firestore.Firestore;
import com.google.cloud.firestore.Query;
import com.google.cloud.firestore.QueryDocumentSnapshot;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Deque;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.ConcurrentLinkedDeque;

@Service
public class FeedService {

    private static final Logger log = LoggerFactory.getLogger(FeedService.class);
    private static final String COLLECTION = "ghostline_posts";
    private static final int MAX_LOCAL = 200;

    private final EmotionService emotion;
    private final Deque<Post> local = new ConcurrentLinkedDeque<>();

    @Autowired(required = false)
    private Firestore firestore;

    public FeedService(EmotionService emotion) {
        this.emotion = emotion;
    }

    public PostDto create(PostRequest req, String anonId) {
        String label = req.emotion();
        if (label == null || label.isBlank() || !emotion.vocabulary().contains(label)) {
            label = emotion.detect(req.body()).primary();
        }
        Post p = new Post(
                UUID.randomUUID().toString(),
                req.body(),
                label,
                0L,
                0L,
                System.currentTimeMillis(),
                anonId
        );

        if (firestore != null) {
            try {
                firestore.collection(COLLECTION).document(p.getId()).set(p).get();
            } catch (Exception e) {
                log.warn("Firestore write failed, caching locally: {}", e.getMessage());
                cacheLocal(p);
            }
        } else {
            cacheLocal(p);
        }

        return toDto(p);
    }

    public List<PostDto> list(int limit) {
        int n = Math.max(1, Math.min(limit, 50));
        if (firestore != null) {
            try {
                ApiFuture<com.google.cloud.firestore.QuerySnapshot> future = firestore
                        .collection(COLLECTION)
                        .orderBy("createdAt", Query.Direction.DESCENDING)
                        .limit(n)
                        .get();
                List<PostDto> out = new ArrayList<>();
                for (QueryDocumentSnapshot doc : future.get().getDocuments()) {
                    Post p = doc.toObject(Post.class);
                    out.add(toDto(p));
                }
                return out;
            } catch (Exception e) {
                log.warn("Firestore read failed, returning local: {}", e.getMessage());
            }
        }
        List<Post> snapshot = new ArrayList<>(local);
        Collections.reverse(snapshot);
        return snapshot.stream().limit(n).map(this::toDto).toList();
    }

    private void cacheLocal(Post p) {
        local.addLast(p);
        while (local.size() > MAX_LOCAL) local.pollFirst();
    }

    private PostDto toDto(Post p) {
        return new PostDto(p.getId(), p.getBody(), p.getEmotion(),
                p.getLikes(), p.getReplies(), p.getCreatedAt());
    }
}
