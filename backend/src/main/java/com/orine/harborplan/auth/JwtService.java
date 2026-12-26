package com.orine.harborplan.auth;


import java.time.Duration;
import java.time.Instant;
import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.stereotype.Service;

import com.orine.harborplan.config.JwtProperties;
import com.orine.harborplan.user.User;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Service
public class JwtService {
        private final  SecretKey  key;
        private final Duration expiration;

        public JwtService(JwtProperties  properties) {
            this.key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(properties.secret()));
            this.expiration = Duration.ofMinutes(properties.expirationMinutes());

        }

        public String generateToken(User user){
            Instant now = Instant.now();
            return Jwts.builder()
                .subject(user.getId().toString())
                .claim("email", user.getEmail())
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plus(expiration)))
                .signWith(key)
                .compact();
        }

        /** Checks the signature and expiry. Throws JwtException if the token is invalid. */
    public AuthenticatedUser parseToken(String token) throws JwtException {
        Claims claims = Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(token)
                .getPayload();

        return new AuthenticatedUser(Long.valueOf(claims.getSubject()), claims.get("email", String.class));
    }

    public long getExpirationSeconds() {
        return expiration.toSeconds();
    }
        
}
