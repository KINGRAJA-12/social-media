package com.example.skr.socialMedia.services;

import com.example.skr.socialMedia.exceptions.UserException;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.util.Date;
import java.util.function.Function;

@Service
public class JwtService {
    private String seckretKey="1234567890987654321234567890987654321abcdefghijklmn";
    private SecretKey getSeckretKey(){
        byte[] hashKey= Decoders.BASE64.decode(seckretKey);
        return Keys.hmacShaKeyFor(hashKey);
    }
    public String generateTokem(String email){
        return Jwts.builder()
                .signWith(getSeckretKey())
                .subject(email)
                .issuedAt(new Date(System.currentTimeMillis()))
                .expiration(new Date(System.currentTimeMillis()+7*24*60*60*1000))
                .compact();
    }
    private Claims extractAllClaims(String token){
            return Jwts.parser()
                    .verifyWith(getSeckretKey())
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
    }
    private <T> T extractClaims(String token, Function<Claims,T>resolver){
        return resolver.apply(extractAllClaims(token));
    }
    public String extractEmail(String token){
        return extractClaims(token,Claims::getSubject);
    }
    public boolean isValidate(String token,String email){
        return extractClaims(token,Claims::getExpiration)
                .after(new Date()) && email
                .equals(extractEmail(token));
    }
}
