package com.example.skr.socialMedia.controllers;

import com.example.skr.socialMedia.models.User;
import com.example.skr.socialMedia.services.AuthServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import com.example.skr.socialMedia.dtos.userDto;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    private AuthServices authServices;
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user)throws Exception{
        return authServices.Register(user);
    }
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody userDto userDto){
        return authServices.Login(userDto);
    }

}
