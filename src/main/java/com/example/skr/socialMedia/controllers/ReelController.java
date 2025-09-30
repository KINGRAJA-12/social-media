package com.example.skr.socialMedia.controllers;

import com.example.skr.socialMedia.dtos.CommentDto;
import com.example.skr.socialMedia.exceptions.UserException;
import com.example.skr.socialMedia.services.ReelServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/reels")
public class ReelController {
    @Autowired
    private ReelServices reelServices;
    @PostMapping("/upload-reel")
    public ResponseEntity<?> upload(@RequestParam("video")MultipartFile video,
                                    @RequestParam("thumnail")MultipartFile thumnail,
                                    @RequestParam("text")String text)throws Exception{
        return reelServices.uploadReels(video,thumnail,text);
    }
    @GetMapping("/delete-reels/{id}")
    public ResponseEntity<?> deleteReels(@PathVariable("id")int id){
        return reelServices.deletePost(id);
    }
    @PostMapping("/add-comment/{id}")
    public ResponseEntity<?> addComment(@RequestBody CommentDto commentDto, @PathVariable("id") int id){
        return reelServices.addCommentToReels(id,commentDto.getText());
    }
    @GetMapping("/delete-reel-comment/{id}/{reelId}")
    public ResponseEntity<?> deleteComment(@PathVariable int id,@PathVariable int reelId){
        return reelServices.deleteCommentFromReels(id,reelId);
    }
    @GetMapping("/get-all-reels")
    public ResponseEntity<?> getAllReels(){
        return reelServices.getAllReels();
    }
    @GetMapping("/get-user-reels/{id}")
    public ResponseEntity<?> getReelsById(@PathVariable int id){
        System.out.println(id);
        return reelServices.getReelsByUser(id);
    }
    @GetMapping("/get-my-reels")
    public ResponseEntity<?> getMyReels(){
        return reelServices.getAllMyReels();
    }
    @GetMapping("/get-reel/{id}")
    public ResponseEntity<?> getSingleReelsById(@PathVariable("id") int id)throws UserException {
        return reelServices.getReelsById(id);
    }
    @GetMapping("/get-reels-comment/{id}")
    public ResponseEntity<?> getReelsCommentByReelsId(@PathVariable int id){
        return reelServices.getReelsCommeny(id);
    }
}
