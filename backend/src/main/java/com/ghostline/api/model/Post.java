package com.ghostline.api.model;

public class Post {
    private String id;
    private String body;
    private String emotion;
    private long likes;
    private long replies;
    private long createdAt;
    private String authorAnonId;

    public Post() {}

    public Post(String id, String body, String emotion, long likes, long replies, long createdAt, String authorAnonId) {
        this.id = id;
        this.body = body;
        this.emotion = emotion;
        this.likes = likes;
        this.replies = replies;
        this.createdAt = createdAt;
        this.authorAnonId = authorAnonId;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getBody() { return body; }
    public void setBody(String body) { this.body = body; }
    public String getEmotion() { return emotion; }
    public void setEmotion(String emotion) { this.emotion = emotion; }
    public long getLikes() { return likes; }
    public void setLikes(long likes) { this.likes = likes; }
    public long getReplies() { return replies; }
    public void setReplies(long replies) { this.replies = replies; }
    public long getCreatedAt() { return createdAt; }
    public void setCreatedAt(long createdAt) { this.createdAt = createdAt; }
    public String getAuthorAnonId() { return authorAnonId; }
    public void setAuthorAnonId(String a) { this.authorAnonId = a; }
}
