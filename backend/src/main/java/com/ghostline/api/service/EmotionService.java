package com.ghostline.api.service;

import com.ghostline.api.config.GhostLineProperties;
import com.ghostline.api.dto.EmotionDtos.DetectResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.time.Duration;
import java.util.Comparator;
import java.util.List;
import java.util.Map;

@Service
public class EmotionService {

    private static final Logger log = LoggerFactory.getLogger(EmotionService.class);
    private static final List<String> EMOTIONS =
            List.of("happy", "sad", "lonely", "calm", "motivated", "anxiety");

    // mapping from HF labels to Ghost Line vocabulary
    private static final Map<String, String> HF_MAP = Map.of(
            "joy", "happy",
            "love", "happy",
            "surprise", "motivated",
            "sadness", "sad",
            "fear", "anxiety",
            "anger", "anxiety",
            "disgust", "anxiety",
            "neutral", "calm"
    );

    private final GhostLineProperties props;
    private final WebClient web;

    public EmotionService(GhostLineProperties props, WebClient web) {
        this.props = props;
        this.web = web;
    }

    public DetectResponse detect(String text) {
        String provider = props.getEmotion().getProvider();
        String apiKey = props.getEmotion().getApiKey();
        boolean hasKey = apiKey != null && !apiKey.isBlank();

        if ("openai".equalsIgnoreCase(provider) && hasKey) {
            try {
                return detectViaOpenAI(text);
            } catch (Exception e) {
                log.warn("OpenAI emotion call failed, falling back: {}", e.getMessage());
            }
        }
        if ("huggingface".equalsIgnoreCase(provider) && hasKey) {
            try {
                return detectViaHuggingFace(text);
            } catch (Exception e) {
                log.warn("HuggingFace emotion call failed, falling back: {}", e.getMessage());
            }
        }
        return heuristic(text);
    }

    @SuppressWarnings("unchecked")
    private DetectResponse detectViaOpenAI(String text) {
        String url = props.getEmotion().getApiUrl();
        if (url == null || url.isBlank() || url.contains("huggingface")) {
            url = "https://api.openai.com/v1/chat/completions";
        }
        String model = props.getEmotion().getModel();
        if (model == null || model.isBlank()) model = "gpt-4o-mini";

        String system = "You classify the emotion of a short message. " +
                "Reply ONLY with strict JSON: {\"primary\":\"<one of happy|sad|lonely|calm|motivated|anxiety>\"," +
                "\"secondary\":\"<one of those or null>\",\"confidence\":<0..1>}. " +
                "No prose, no markdown.";

        Map<String, Object> body = Map.of(
                "model", model,
                "temperature", 0,
                "response_format", Map.of("type", "json_object"),
                "messages", List.of(
                        Map.of("role", "system", "content", system),
                        Map.of("role", "user", "content", text)
                )
        );

        Map<String, Object> resp = web.post()
                .uri(url)
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + props.getEmotion().getApiKey())
                .header(HttpHeaders.CONTENT_TYPE, "application/json")
                .bodyValue(body)
                .retrieve()
                .bodyToMono(Map.class)
                .timeout(Duration.ofSeconds(12))
                .block();

        if (resp == null) throw new RuntimeException("empty OpenAI response");
        List<Map<String, Object>> choices = (List<Map<String, Object>>) resp.get("choices");
        if (choices == null || choices.isEmpty()) throw new RuntimeException("no choices in OpenAI response");
        Map<String, Object> message = (Map<String, Object>) choices.get(0).get("message");
        String content = message == null ? "" : String.valueOf(message.get("content"));

        Map<String, Object> parsed = parseLooseJson(content);
        String primary = sanitizeLabel((String) parsed.getOrDefault("primary", "calm"));
        Object secObj = parsed.get("secondary");
        String secondary = secObj == null || "null".equalsIgnoreCase(String.valueOf(secObj))
                ? null
                : sanitizeLabel(String.valueOf(secObj));
        double confidence = 0.8;
        Object conf = parsed.get("confidence");
        if (conf instanceof Number n) confidence = Math.max(0.5, Math.min(0.99, n.doubleValue()));

        return new DetectResponse(primary, secondary, confidence, "openai");
    }

    private String sanitizeLabel(String label) {
        if (label == null) return "calm";
        String l = label.trim().toLowerCase();
        return EMOTIONS.contains(l) ? l : "calm";
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> parseLooseJson(String s) {
        if (s == null) return Map.of();
        int start = s.indexOf('{');
        int end = s.lastIndexOf('}');
        if (start < 0 || end <= start) return Map.of();
        String json = s.substring(start, end + 1);
        try {
            return new com.fasterxml.jackson.databind.ObjectMapper().readValue(json, Map.class);
        } catch (Exception e) {
            return Map.of();
        }
    }

    @SuppressWarnings("unchecked")
    private DetectResponse detectViaHuggingFace(String text) {
        Object body = web.post()
                .uri(props.getEmotion().getApiUrl())
                .header(HttpHeaders.AUTHORIZATION, "Bearer " + props.getEmotion().getApiKey())
                .bodyValue(Map.of("inputs", text))
                .retrieve()
                .bodyToMono(Object.class)
                .timeout(Duration.ofSeconds(8))
                .block();

        // HF returns either List<List<Map>> or List<Map>
        List<Map<String, Object>> scores;
        if (body instanceof List<?> outer && !outer.isEmpty() && outer.get(0) instanceof List<?> inner) {
            scores = (List<Map<String, Object>>) inner;
        } else if (body instanceof List<?> flat) {
            scores = (List<Map<String, Object>>) flat;
        } else {
            return heuristic(text);
        }

        scores.sort(Comparator.comparingDouble(
                (Map<String, Object> m) -> ((Number) m.get("score")).doubleValue()).reversed());

        String primaryLabel = (String) scores.get(0).get("label");
        double confidence = ((Number) scores.get(0).get("score")).doubleValue();
        String secondaryLabel = scores.size() > 1 ? (String) scores.get(1).get("label") : null;

        return new DetectResponse(
                HF_MAP.getOrDefault(primaryLabel.toLowerCase(), "calm"),
                secondaryLabel != null ? HF_MAP.getOrDefault(secondaryLabel.toLowerCase(), null) : null,
                Math.min(0.99, Math.max(0.55, confidence)),
                "huggingface"
        );
    }

    private DetectResponse heuristic(String text) {
        String t = text == null ? "" : text.toLowerCase();
        Map<String, List<String>> kw = Map.of(
                "sad", List.of("empty", "sad", "cry", "tired", "hurt", "broken"),
                "lonely", List.of("lonely", "no one", "nobody", "alone", "isolated"),
                "anxiety", List.of("anxious", "panic", "worried", "racing", "scared", "nervous"),
                "motivated", List.of("focus", "win", "build", "push", "create", "ship"),
                "happy", List.of("happy", "joy", "love", "great", "glad", "smile"),
                "calm", List.of("calm", "peace", "quiet", "still", "okay")
        );
        String best = "calm";
        int bestScore = 0;
        String second = null;
        int secondScore = 0;
        for (Map.Entry<String, List<String>> e : kw.entrySet()) {
            int s = 0;
            for (String w : e.getValue()) if (t.contains(w)) s++;
            if (s > bestScore) {
                second = best; secondScore = bestScore;
                best = e.getKey(); bestScore = s;
            } else if (s > secondScore) {
                second = e.getKey(); secondScore = s;
            }
        }
        double conf = Math.min(0.95, 0.55 + bestScore * 0.12);
        return new DetectResponse(best, bestScore > 0 ? second : null, conf, "internal");
    }

    public List<String> vocabulary() {
        return EMOTIONS;
    }
}
