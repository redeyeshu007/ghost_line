package com.ghostline.api.config;

import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
@ConfigurationProperties(prefix = "ghostline")
public class GhostLineProperties {

    private final Jwt jwt = new Jwt();
    private final Cors cors = new Cors();
    private final Firebase firebase = new Firebase();
    private final Emotion emotion = new Emotion();

    public Jwt getJwt() { return jwt; }
    public Cors getCors() { return cors; }
    public Firebase getFirebase() { return firebase; }
    public Emotion getEmotion() { return emotion; }

    public static class Jwt {
        private String secret;
        private long ttlMinutes = 1440;
        public String getSecret() { return secret; }
        public void setSecret(String s) { this.secret = s; }
        public long getTtlMinutes() { return ttlMinutes; }
        public void setTtlMinutes(long t) { this.ttlMinutes = t; }
    }

    public static class Cors {
        private List<String> allowedOrigins = List.of("http://localhost:5173");
        public List<String> getAllowedOrigins() { return allowedOrigins; }
        public void setAllowedOrigins(List<String> o) { this.allowedOrigins = o; }
    }

    public static class Firebase {
        private boolean enabled = false;
        private String credentialsPath;
        private String credentialsJson;
        private String projectId;
        public boolean isEnabled() { return enabled; }
        public void setEnabled(boolean enabled) { this.enabled = enabled; }
        public String getCredentialsPath() { return credentialsPath; }
        public void setCredentialsPath(String p) { this.credentialsPath = p; }
        public String getCredentialsJson() { return credentialsJson; }
        public void setCredentialsJson(String j) { this.credentialsJson = j; }
        public String getProjectId() { return projectId; }
        public void setProjectId(String p) { this.projectId = p; }
    }

    public static class Emotion {
        private String provider = "internal";
        private String apiUrl;
        private String apiKey;
        private String model = "gpt-4o-mini";
        public String getProvider() { return provider; }
        public void setProvider(String p) { this.provider = p; }
        public String getApiUrl() { return apiUrl; }
        public void setApiUrl(String u) { this.apiUrl = u; }
        public String getApiKey() { return apiKey; }
        public void setApiKey(String k) { this.apiKey = k; }
        public String getModel() { return model; }
        public void setModel(String m) { this.model = m; }
    }
}
