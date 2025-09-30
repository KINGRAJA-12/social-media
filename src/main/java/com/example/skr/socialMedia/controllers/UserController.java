package com.example.skr.socialMedia.controllers;

import com.example.skr.socialMedia.services.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/user")
public class UserController {
    @Autowired
    private UserService userService;
    @PostMapping("/upload")
    public ResponseEntity<?> uploadProfile(@RequestParam("image")MultipartFile file)throws Exception{
        return userService.uploadProfile(file);
    }
    @GetMapping("/get-me")
    public ResponseEntity<?> getMe(){
        return userService.getProfile();
    }

    @GetMapping("/view-profile/{id}")
    public ResponseEntity<?> viewUserProfile(@PathVariable int id){
        return userService.viewUserProfile(id);
    }
    @GetMapping("/like/{id}")
    public ResponseEntity<?> likeAddOrRemove(@PathVariable int id){
        return userService.likeAddOrRemove(id);
    }
    @GetMapping("/follow/{id}")
    public ResponseEntity<?> followUser(@PathVariable int id){
        return userService.follow(id);
    }
    @GetMapping("/unfollow/{id}")
    public ResponseEntity<?> unfollowUser(@PathVariable int id){
        return userService.unfollow(id);
    }
    @GetMapping("/reels-like/{id}")
    public ResponseEntity<?> reelsLikeAddOrRemove(@PathVariable int id){
        return userService.reelLikeOrRemove(id);
    }
    @GetMapping("/get-follower/{id}")
    public ResponseEntity<?> getFollowers(@PathVariable int id){
        return userService.getFollowers(id);
    }
    @GetMapping("/get-following/{id}")
    public ResponseEntity<?> getFollowing(@PathVariable int id){
        return userService.getFollowing(id);
    }

    @GetMapping("/get-users")
    public ResponseEntity<?> getAllUser(){
        return userService.getAllUser();
    }
}
