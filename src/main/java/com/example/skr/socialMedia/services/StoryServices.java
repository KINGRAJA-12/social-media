package com.example.skr.socialMedia.services;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.example.skr.socialMedia.dtos.StoryDto;
import com.example.skr.socialMedia.exceptions.UserException;
import com.example.skr.socialMedia.models.Story;
import com.example.skr.socialMedia.models.User;
import com.example.skr.socialMedia.repositories.StoryRepository;
import com.example.skr.socialMedia.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class StoryServices {
    @Autowired
    private StoryRepository storyRepository;
    @Autowired
    private Cloudinary cloudinary;
    @Autowired
    private UserRepository userRepository;
    public ResponseEntity<?> uploadStory(MultipartFile image,String info)throws Exception{
        Authentication authentication= SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("Failed to find user"));
        Map<String,Object> result;
        Story story=new Story();
        if(image.isEmpty()){
            throw new UserException("required image is missing");
        }
        try{
            result = cloudinary.uploader().upload(image.getBytes(), ObjectUtils.asMap("folder", "socialMedia"));
            story.setStoryImg(result.get("secure_url").toString());
            story.setPublicId(result.get("public_id").toString());
        }
        catch (Exception e){
            throw new UserException("Failed to upload");
        }
        story.setInfo(info);
        story.setUser(user);
        Story savedStory=storyRepository.save(story);
        return ResponseEntity.ok(savedStory);
    }
    public ResponseEntity<?> deleteStory(int id){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        Story story=storyRepository.findById(id).orElseThrow(()->new UserException("required story is missing"));
        if(!story.getUser().getEmail().equals(email)){
            throw new UserException("you cannot not delete this bro");
        }
        Map<String,Object> result;
        try{
          result=cloudinary.uploader().destroy(story.getPublicId(),ObjectUtils.asMap("folder","socialMedia"));
        }catch (Exception e){
            throw new UserException("failed to delete");
        }
        storyRepository.delete(story);
        return ResponseEntity.ok(story);
    }
    public ResponseEntity<?> getAllUserStories(){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("user not found"));
        LocalDateTime noew=LocalDateTime.now();
        LocalDateTime cutoff=noew.minusHours(24);
        List<Story> storyList = user.getFollowing().stream()
                .flatMap(followedUser ->
                        storyRepository.findByUser(followedUser).stream()
                                .filter(st -> st.getCreateTime().isAfter(cutoff))
                )
                .toList();

        return ResponseEntity.ok(storyList);
    }
    public ResponseEntity<?> getUserActiveStories(int id){
        User user=userRepository.findById(id).orElseThrow(()->new UserException("user not found"));
        LocalDateTime cutoff=LocalDateTime.now().minusHours(24);
        List<Story> storyList=storyRepository.findByUser(user).stream().filter(st->st.getCreateTime().isAfter(cutoff)).toList();
        return ResponseEntity.ok(storyList);
    }
}
