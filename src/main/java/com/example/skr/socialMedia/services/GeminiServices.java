package com.example.skr.socialMedia.services;

import com.example.skr.socialMedia.exceptions.UserException;
import com.example.skr.socialMedia.models.Gemini;
import com.example.skr.socialMedia.models.User;
import com.example.skr.socialMedia.repositories.GeminiRepository;
import com.example.skr.socialMedia.repositories.UserRepository;
import org.cloudinary.json.JSONArray;
import org.cloudinary.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;

@Service
public class GeminiServices {
    @Value("${gemini.apikey}")
    private String apiKey;

    @Value("${gemini.url}")
    private String geminiUrl;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private GeminiRepository geminiRepository;
    private final RestTemplate restTemplate = new RestTemplate();
    public ResponseEntity<?> generateText(String prompt) {
        try {
            System.out.println(prompt);
            Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
            User user=userRepository.findByEmail(authentication.getName()).orElseThrow(()->new UserException("user not found"));
            JSONObject requestBody = new JSONObject()
                    .put("contents", new JSONArray()
                            .put(new JSONObject()
                                    .put("parts", new JSONArray()
                                            .put(new JSONObject().put("text", prompt))
                                    )
                            )
                    );
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("x-goog-api-key", apiKey);
            HttpEntity<String> entity = new HttpEntity<>(requestBody.toString(), headers);
            ResponseEntity<String> response = restTemplate.exchange(
                    geminiUrl, HttpMethod.POST, entity, String.class
            );
            String responseText = extractText(response.getBody());
            Gemini gemini = new Gemini();
            gemini.setUser(user);
            gemini.setPrompt(prompt);
            gemini.setResponse(responseText);

            Gemini saved = geminiRepository.save(gemini);

            return ResponseEntity.ok(saved);

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Gemini API call failed: " + e.getMessage());
        }
    }

    public ResponseEntity<?> getHistoryByUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UserException("User not found"));

        List<Gemini> geminiList = geminiRepository.findByUser(user);
        return ResponseEntity.ok(geminiList);
    }

    private String extractText(String json) {
        try {
            JSONObject obj = new JSONObject(json);
            return obj.getJSONArray("candidates")
                    .getJSONObject(0)
                    .getJSONObject("content")
                    .getJSONArray("parts")
                    .getJSONObject(0)
                    .getString("text");
        } catch (Exception e) {
            return "Error parsing response";
        }
    }


}
