package com.example.skr.socialMedia.controllers;

import com.example.skr.socialMedia.dtos.StoryDto;
import com.example.skr.socialMedia.services.StoryServices;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/story")
public class StoryController {
    @Autowired
    private StoryServices storyServices;
    @PostMapping("/upload-story")
    public ResponseEntity<?> uploadStory(@RequestParam("image") MultipartFile image,@RequestParam("info") String info)throws Exception{
       System.out.println("this is called");
        return storyServices.uploadStory(image,info);
    }
    @GetMapping("/delete-story/{id}")
    public ResponseEntity<?> deleteStory(@PathVariable int id){
        return storyServices.deleteStory(id);
    }

    @GetMapping("/get-all-stories")
    public ResponseEntity<?> getActiveStory(){
        return storyServices.getAllUserStories();
    }
    @GetMapping("/get-user-story/{id}")
    public ResponseEntity<?> getUserStory(@PathVariable int id){
        return storyServices.getUserActiveStories(id);
    }
}
