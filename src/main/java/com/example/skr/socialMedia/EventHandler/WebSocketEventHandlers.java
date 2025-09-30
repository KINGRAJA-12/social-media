package com.example.skr.socialMedia.EventHandler;

import com.example.skr.socialMedia.services.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class WebSocketEventHandlers {

    @Autowired
    private SimpMessagingTemplate simpMessagingTemplate;

    @Autowired
    private JwtService jwtService;

    private final Set<String> online = ConcurrentHashMap.newKeySet();

    @EventListener
    public void handleConnect(SessionConnectEvent event) {
        StompHeaderAccessor headerAccessor = StompHeaderAccessor.wrap(event.getMessage());
        String token = headerAccessor.getFirstNativeHeader("Authorization");
        if (token != null && token.startsWith("Bearer ")) {
            token = token.substring(7);
            try {
                String email = jwtService.extractEmail(token);
                if (jwtService.isValidate(token, email)) {
                    online.add(email);
                    headerAccessor.getSessionAttributes().put("username", email);
                    simpMessagingTemplate.convertAndSend("/topic/presence", online);
                    System.out.println("✅ User connected: " + email);
                }
            } catch (Exception e) {
                System.out.println("❌ Invalid JWT, rejecting connection.");
            }
        } else {
            System.out.println("❌ No token provided, rejecting connection.");
        }
    }

    @EventListener
    public void handleDisconnect(SessionDisconnectEvent event) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        String username = (String) accessor.getSessionAttributes().get("username");
        if (username != null) {
            online.remove(username);
            simpMessagingTemplate.convertAndSend("/topic/presence", online);
            System.out.println("❌ User disconnected: " + username);
        }
    }
}
