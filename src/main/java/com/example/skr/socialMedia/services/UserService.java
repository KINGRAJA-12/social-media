package com.example.skr.socialMedia.services;

import com.cloudinary.utils.ObjectUtils;
import com.example.skr.socialMedia.dtos.ProfileDto;
import com.example.skr.socialMedia.exceptions.UserException;
import com.example.skr.socialMedia.models.Post;
import com.example.skr.socialMedia.models.Profile;
import com.example.skr.socialMedia.models.Reel;
import com.example.skr.socialMedia.models.User;
import com.example.skr.socialMedia.repositories.PostRepository;
import com.example.skr.socialMedia.repositories.ProfileRespository;
import com.example.skr.socialMedia.repositories.ReelRepository;
import com.example.skr.socialMedia.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

@Service
public class UserService {
    @Autowired
    private  UserRepository userRepository;
    @Autowired
    private ReelRepository reelRepository;
    @Autowired
    private PostRepository postRepository;
    @Autowired
    private ProfileRespository profileRespository;
    String currentDir=System.getProperty("user.dir");
    Path uploadTo= Paths.get(currentDir,"profileImg");
    public ResponseEntity<?> uploadProfile(MultipartFile file)throws Exception{
        Authentication authentication= SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake credential"));
        File path=new File(uploadTo.toString());
        if(!path.exists())
        {
            path.mkdirs();
        }
        if(file.isEmpty()){
            throw new UserException("please select the valid profile picture");
        }
        String storedName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
        Path uploadPath=uploadTo.resolve(storedName);
        file.transferTo(uploadPath.toFile());
        String publicUrl = "http://localhost:8080/api/file/" + storedName;
        Profile profile=new Profile();
        profile.setFileName(storedName);
        profile.setUrl(publicUrl);
        profileRespository.save(profile);
        user.setProfile(profile);
        User savedUser=userRepository.save(user);
        return ResponseEntity.status(200).body(savedUser);
    }
    public ResponseEntity<?> getProfile(){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("user not found"));
        return ResponseEntity.ok(user);
    }
    public ResponseEntity<?> viewUserProfile(int id){
        User user=userRepository.findById(id).orElseThrow(()->new UserException("require user is missing"));
        List<Post> postList=postRepository.findByUserId(id).reversed();
        Map<String,Object> response=new HashMap<>();
        response.put("user",user);
        response.put("posts",postList);
        response.put("reels",Collections.EMPTY_LIST);
        return ResponseEntity.ok(response);
    }
    public ResponseEntity<?> likeAddOrRemove(int id){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake data"));
        Post post=postRepository.findById(id).orElseThrow(()->new UserException("require post not found"));
        if(post.getLikes().contains(user)){
            post.getLikes().remove(user);
        }
        else{
            post.getLikes().add(user);
        }
        Post savedPost=postRepository.save(post);
        return ResponseEntity.ok(user);
    }
    public ResponseEntity<?> reelLikeOrRemove(int id){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email= authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake credential"));
        Reel reel=reelRepository.findById(id).orElseThrow(()->new UserException("required reel not found"));
        if(reel.getLikes().contains(user)){
            reel.getLikes().remove(user);
        }else {
            reel.getLikes().add(user);
        }
        reelRepository.save(reel);
        return ResponseEntity.ok(user);
    }
    public ResponseEntity<?> follow(int id){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User fromUser=userRepository.findByEmail(email).orElseThrow(()->new UserException("user not found"));
        User toUser=userRepository.findById(id).orElseThrow(()->new UserException("user not found"));
        fromUser.getFollowing().add(toUser);
        toUser.getFollowers().add(fromUser);
        userRepository.saveAll(Arrays.asList(fromUser,toUser));
        return ResponseEntity.ok("ok");
    }
    public ResponseEntity<?> unfollow(int id){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User fromUser=userRepository.findByEmail(email).orElseThrow(()->new UserException("user not found"));
        User toUser=userRepository.findById(id).orElseThrow(()->new UserException("user not found"));
        fromUser.getFollowing().remove(toUser);
        toUser.getFollowers().remove(fromUser);
        userRepository.saveAll(Arrays.asList(fromUser,toUser));
        return ResponseEntity.ok("ok");
    }
    public ResponseEntity<?> getFollowers(int id){
        User user=userRepository.findById(id).orElseThrow(()->new UserException("user not found"));
        return ResponseEntity.ok(user.getFollowers());
    }
    public ResponseEntity<?> getFollowing(int id){
        User user=userRepository.findById(id).orElseThrow(()->new UserException("user not found"));
        return ResponseEntity.ok(user.getFollowing());
    }
    public ResponseEntity<?> getAllUser(){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        List<User> userList=userRepository.findByEmailNot(email);
        return ResponseEntity.ok(userList);
    }

}
