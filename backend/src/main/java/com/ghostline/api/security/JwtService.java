package com.ghostline.api.security;

import com.ghostline.api.config.GhostLineProperties;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import java.util.Map;

@Service
public class JwtService {

    private final SecretKey key;
    private final long ttlMillis;

    public JwtService(GhostLineProperties props) {
        String secret = props.getJwt().getSecret();
        byte[] bytes;
        if (secret != null && secret.matches("^[A-Za-z0-9+/=]+$") && secret.length() >= 32) {
            try {
                bytes = Decoders.BASE64.decode(secret);
            } catch (Exception e) {
                bytes = secret.getBytes(StandardCharsets.UTF_8);
            }
        } else {
            bytes = secret == null ? new byte[0] : secret.getBytes(StandardCharsets.UTF_8);
        }
        this.key = Keys.hmacShaKeyFor(padToMinimum(bytes));
        this.ttlMillis = props.getJwt().getTtlMinutes() * 60_000L;
    }

    public String issue(String anonId, String handle) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(anonId)
                .claims(Map.of("handle", handle))
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusMillis(ttlMillis)))
                .signWith(key)
                .compact();
    }

    public Claims parse(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload();
    }

    private byte[] padToMinimum(byte[] in) {
        if (in.length >= 32) return in;
        byte[] out = new byte[32];
        System.arraycopy(in, 0, out, 0, in.length);
        return out;
    }
}
