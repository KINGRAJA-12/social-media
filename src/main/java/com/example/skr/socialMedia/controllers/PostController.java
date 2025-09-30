package com.example.skr.socialMedia.controllers;
import com.example.skr.socialMedia.services.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/post")
public class PostController {
    @Autowired
    private PostService postService;
    @PostMapping("/upload")
    public ResponseEntity<?> uploadPost(@RequestParam("file") MultipartFile file,@RequestParam("text")String text)throws Exception{
        return postService.uploadPost(file,text);
    }
    @GetMapping("/get-all-post")
    public ResponseEntity<?> getAllPost(){
        return postService.getAllPost();
    }
    @GetMapping("/delete/{id}")
    public ResponseEntity<?> deletePost(@PathVariable("id") int id)throws Exception{
        return postService.deletePost(id);
    }
    @GetMapping("/get-all-latest-post")
    public ResponseEntity<?> getAllLatestPost(){
        return postService.getAllLatestPost();
    }
    @GetMapping("/get-post/{id}")
    public ResponseEntity<?> getPostById(@PathVariable int id){
        return postService.getPostById(id);
    }
    @GetMapping("/get-user-post/{id}")
    public ResponseEntity<?> getPostByUserId(@PathVariable int id){
        return postService.getPostByUserId(id);
    }

}
