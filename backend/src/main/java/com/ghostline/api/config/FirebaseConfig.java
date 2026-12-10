package com.ghostline.api.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.cloud.FirestoreClient;
import com.google.cloud.firestore.Firestore;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.io.ByteArrayInputStream;
import java.io.FileInputStream;
import java.nio.charset.StandardCharsets;

@Configuration
public class FirebaseConfig {

    private static final Logger log = LoggerFactory.getLogger(FirebaseConfig.class);
    private final GhostLineProperties props;

    public FirebaseConfig(GhostLineProperties props) {
        this.props = props;
    }

    @Bean
    public Firestore firestore() {
        if (!props.getFirebase().isEnabled()) {
            log.info("Firebase disabled — running in stateless mode.");
            return null;
        }
        try {
            FirebaseApp app;
            if (!FirebaseApp.getApps().isEmpty()) {
                app = FirebaseApp.getInstance();
            } else {
                GoogleCredentials creds = loadCredentials();
                FirebaseOptions.Builder b = FirebaseOptions.builder().setCredentials(creds);
                if (props.getFirebase().getProjectId() != null && !props.getFirebase().getProjectId().isBlank()) {
                    b.setProjectId(props.getFirebase().getProjectId());
                }
                app = FirebaseApp.initializeApp(b.build());
                log.info("Firebase initialized.");
            }
            return FirestoreClient.getFirestore(app);
        } catch (Exception e) {
            log.warn("Firebase init failed — continuing without persistence: {}", e.getMessage());
            return null;
        }
    }

    private GoogleCredentials loadCredentials() throws Exception {
        String json = props.getFirebase().getCredentialsJson();
        if (json != null && !json.isBlank()) {
            return GoogleCredentials.fromStream(new ByteArrayInputStream(json.getBytes(StandardCharsets.UTF_8)));
        }
        String path = props.getFirebase().getCredentialsPath();
        if (path != null && !path.isBlank()) {
            return GoogleCredentials.fromStream(new FileInputStream(path));
        }
        return GoogleCredentials.getApplicationDefault();
    }
}
