package com.ghostline.api.service;

import com.ghostline.api.dto.RoomMessageDtos.MessageDto;
import com.ghostline.api.dto.RoomMessageDtos.SendRequest;
import com.ghostline.api.model.RoomMessage;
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
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentLinkedDeque;
import java.util.concurrent.TimeUnit;

@Service
public class RoomMessageService {

    private static final Logger log = LoggerFactory.getLogger(RoomMessageService.class);
    private static final String COLLECTION = "ghostline_rooms";
    private static final String SUBCOLLECTION = "messages";
    private static final int MAX_LOCAL_PER_ROOM = 200;

    private static final Set<String> VALID_ROOMS =
            Set.of("rain", "forest", "void", "neon", "sunrise", "static");

    private final EmotionService emotion;
    private final Map<String, Deque<RoomMessage>> localByRoom = new ConcurrentHashMap<>();

    @Autowired(required = false)
    private Firestore firestore;

    public RoomMessageService(EmotionService emotion) {
        this.emotion = emotion;
    }

    public boolean isValidRoom(String roomId) {
        return roomId != null && VALID_ROOMS.contains(roomId);
    }

    private static final long FIRESTORE_TIMEOUT_MS = 2500;

    public MessageDto send(String roomId, SendRequest req, String author, String anonId) {
        String label = emotion.detect(req.body()).primary();
        RoomMessage m = new RoomMessage(
                UUID.randomUUID().toString(),
                roomId,
                req.body(),
                author,
                anonId,
                label,
                System.currentTimeMillis()
        );

        cacheLocal(roomId, m);

        if (firestore != null) {
            firestore.collection(COLLECTION)
                    .document(roomId)
                    .collection(SUBCOLLECTION)
                    .document(m.getId())
                    .set(m);
        }

        return toDto(m);
    }

    public List<MessageDto> list(String roomId, int limit) {
        int n = Math.max(1, Math.min(limit, 100));
        if (firestore != null) {
            try {
                ApiFuture<com.google.cloud.firestore.QuerySnapshot> future = firestore
                        .collection(COLLECTION)
                        .document(roomId)
                        .collection(SUBCOLLECTION)
                        .orderBy("createdAt", Query.Direction.DESCENDING)
                        .limit(n)
                        .get();
                List<MessageDto> out = new ArrayList<>();
                for (QueryDocumentSnapshot doc : future.get(FIRESTORE_TIMEOUT_MS, TimeUnit.MILLISECONDS).getDocuments()) {
                    RoomMessage m = doc.toObject(RoomMessage.class);
                    out.add(toDto(m));
                    cacheLocal(roomId, m);
                }
                Collections.reverse(out);
                return out;
            } catch (Exception e) {
                log.debug("Firestore read for room {} fell back to local: {}", roomId, e.getMessage());
            }
        }
        Deque<RoomMessage> q = localByRoom.get(roomId);
        if (q == null) return List.of();
        List<RoomMessage> snapshot = new ArrayList<>(q);
        int from = Math.max(0, snapshot.size() - n);
        return snapshot.subList(from, snapshot.size()).stream().map(this::toDto).toList();
    }

    private void cacheLocal(String roomId, RoomMessage m) {
        Deque<RoomMessage> q = localByRoom.computeIfAbsent(roomId, k -> new ConcurrentLinkedDeque<>());
        q.addLast(m);
        while (q.size() > MAX_LOCAL_PER_ROOM) q.pollFirst();
    }

    private MessageDto toDto(RoomMessage m) {
        return new MessageDto(m.getId(), m.getRoomId(), m.getBody(),
                m.getAuthor(), m.getEmotion(), m.getCreatedAt());
    }
}
