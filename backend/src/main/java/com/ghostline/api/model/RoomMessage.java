package com.ghostline.api.model;

public class RoomMessage {
    private String id;
    private String roomId;
    private String body;
    private String author;
    private String authorAnonId;
    private String emotion;
    private long createdAt;

    public RoomMessage() {}

    public RoomMessage(String id, String roomId, String body, String author,
                       String authorAnonId, String emotion, long createdAt) {
        this.id = id;
        this.roomId = roomId;
        this.body = body;
        this.author = author;
        this.authorAnonId = authorAnonId;
        this.emotion = emotion;
        this.createdAt = createdAt;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getRoomId() { return roomId; }
    public void setRoomId(String roomId) { this.roomId = roomId; }
    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    public String getAuthorAnonId() { return authorAnonId; }
    public void setAuthorAnonId(String authorAnonId) { this.authorAnonId = authorAnonId; }
    public String getEmotion() { return emotion; }
    public void setEmotion(String emotion) { this.emotion = emotion; }
    public long getCreatedAt() { return createdAt; }
    public void setCreatedAt(long createdAt) { this.createdAt = createdAt; }
}
