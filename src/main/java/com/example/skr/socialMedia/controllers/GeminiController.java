package com.example.skr.socialMedia.controllers;

import com.example.skr.socialMedia.dtos.GeminiDto;
import com.example.skr.socialMedia.services.GeminiServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/gemini")
public class GeminiController {
    @Autowired
    private GeminiServices geminiServices;
    @GetMapping("/get-gemini-chat")
    public ResponseEntity<?> getHistoryOfGemini(){
        return geminiServices.getHistoryByUser();
    }
    @PostMapping("/generate-text")
    public ResponseEntity<?> getMessageFromeGemini(@RequestBody GeminiDto geminiDto){
        System.out.println(geminiDto.getPrompt());
        return geminiServices.generateText(geminiDto.getPrompt());
    }
}
