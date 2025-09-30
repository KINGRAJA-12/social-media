package com.example.skr.socialMedia.controllers;

import com.example.skr.socialMedia.dtos.CommentDto;
import com.example.skr.socialMedia.repositories.CommentRepository;
import com.example.skr.socialMedia.services.CommentServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/comment")
public class CommentController {
    @Autowired
    private CommentServices commentServices;
    @PostMapping("/add-comment/{id}")
    public ResponseEntity<?> addComment(@RequestBody CommentDto commentDto, @PathVariable int id){
        return commentServices.addComments(id,commentDto.getText());
    }
    @GetMapping("/delete-comment/{id}/{postId}")
    public ResponseEntity<?> deleteComment(@PathVariable int id,@PathVariable int postId){
        return commentServices.deleteComment(id,postId);
    }
    @GetMapping("/get-comments-by-post/{id}")
    public ResponseEntity<?>getCommentByPost(@PathVariable int id){
        return commentServices.getCommentByPostId(id);
    }
}
