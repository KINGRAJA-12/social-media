package com.example.skr.socialMedia.services;

import com.example.skr.socialMedia.dtos.MessageDto;
import com.example.skr.socialMedia.exceptions.UserException;
import com.example.skr.socialMedia.models.Message;
import com.example.skr.socialMedia.models.User;
import com.example.skr.socialMedia.repositories.MessageRepository;
import com.example.skr.socialMedia.repositories.UserRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MessageService {
    @Autowired
    private MessageRepository messageRepository;

    @Autowired
    private UserRepository userRepository;
    public ResponseEntity<?> addChat(MessageDto messageDto){
        if(messageDto.getText().isEmpty())throw new UserException("all field are required");
        Authentication authentication= SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("unauthorized"));
        User receiver=userRepository.findById(messageDto.getReceiverid()).orElseThrow(()->new UserException("reciver not found"));
        Message message=new Message();
        message.setText(messageDto.getText());
        message.setSenderId(user);
        message.setReceiverId(receiver);
        Message savedMsg=messageRepository.save(message);
        return ResponseEntity.ok(savedMsg);
    }
    @Transactional
    public ResponseEntity<?> getAllChat(int reciverId){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("Require sender missing"));
        List<Message> messageList=messageRepository.findBySenderIdAndReceiverId(user.getId(),reciverId);
        return ResponseEntity.ok(messageList);
    }
}
