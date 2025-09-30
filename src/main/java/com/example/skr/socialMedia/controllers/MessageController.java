package com.example.skr.socialMedia.controllers;

import com.example.skr.socialMedia.dtos.MessageDto;
import com.example.skr.socialMedia.services.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/message")
public class MessageController {
    @Autowired
    private MessageService messageService;
    @PostMapping("/add-chat")
    public ResponseEntity<?> addChat(@RequestBody  MessageDto messageDto){
        return messageService.addChat(messageDto);
    }
    @GetMapping("/get-all-chat/{id}")
    public ResponseEntity<?> getAllChat(@PathVariable int id){
        return messageService.getAllChat(id);
    }
}
