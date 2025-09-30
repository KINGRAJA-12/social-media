package com.example.skr.socialMedia.services;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.example.skr.socialMedia.exceptions.UserException;
import com.example.skr.socialMedia.models.Reel;
import com.example.skr.socialMedia.models.ReelsComment;
import com.example.skr.socialMedia.models.User;
import com.example.skr.socialMedia.repositories.ReelRepository;
import com.example.skr.socialMedia.repositories.ReelsCommentRepository;
import com.example.skr.socialMedia.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.sql.SQLOutput;
import java.util.List;
import java.util.Map;

@Service
public class ReelServices {
    @Autowired
    private ReelRepository reelRepository;
    @Autowired
    private ReelsCommentRepository reelsCommentRepository;
    @Autowired
    private Cloudinary cloudinary;
    @Autowired
    private UserRepository userRepository;
    @Transactional
    public ResponseEntity<?> uploadReels(MultipartFile video,MultipartFile image,String text)throws Exception{
        Authentication authentication= SecurityContextHolder.getContext().getAuthentication();
        String email= authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake data"));
        if(video.isEmpty()||image.isEmpty()){
            throw new UserException("please select proper reals");
        }
        Map<String, Object> result;
        try {
            result = cloudinary.uploader().upload(video.getBytes(), ObjectUtils.asMap("resource_type", "video","folder", "socialMedia"));
        }catch (Exception e){
            throw new UserException(e.getMessage());
        }
        String videoSecurlUrl=result.get("secure_url").toString();
        String videoPublicId=result.get("public_id").toString();
        Map<String,Object> res;
        try{
            res=cloudinary.uploader().upload(image.getBytes(),ObjectUtils.asMap("folder","socialMedia"));
        }catch (Exception e){
            throw new UserException(e.getMessage());
        }
        String thumnailSecurlUrl=res.get("secure_url").toString();
        String thumnailPublicId=res.get("public_id").toString();
        if(videoSecurlUrl.isEmpty() || videoPublicId.isEmpty() || thumnailSecurlUrl.isEmpty() || thumnailPublicId.isEmpty()){
            throw new UserException("failed to upload reels");
        }
        Reel reel=new Reel();
        reel.setVideoUrl(videoSecurlUrl);
        reel.setVideoPublicId(videoPublicId);
        reel.setThumnailUrl(thumnailSecurlUrl);
        reel.setThumnailPublicId(thumnailPublicId);
        if(text.isEmpty()){
            reel.setDescribtion(null);
        }
        else{
            reel.setDescribtion(text);
        }
        reel.setUser(user);
        Reel savedReel=reelRepository.save(reel);
        return ResponseEntity.ok(savedReel);

    }
    @Transactional
    public ResponseEntity<?> deletePost(int id){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake id bro..."));
        Reel reel=reelRepository.findByIdAndUser(id,user).orElseThrow(()->new UserException("requested reels not found"));
        try{
            Map<String,Object> result=cloudinary.uploader().destroy(reel.getVideoPublicId(),ObjectUtils.emptyMap());
        }catch (Exception e){
            throw new UserException(e.getMessage());
        }
        try{
            Map<String,Object> result=cloudinary.uploader().destroy(reel.getThumnailPublicId(),ObjectUtils.emptyMap());
        }catch (Exception e){
            throw new UserException(e.getMessage());
        }
        reelRepository.delete(reel);
        return ResponseEntity.ok("reels deleted sucessfully");
    }
    public ResponseEntity<?> getAllReels(){
        List<Reel> reelList=reelRepository.findAll().reversed();
        return ResponseEntity.ok(reelList);
    }
    public ResponseEntity<?> addCommentToReels(int id,String text){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        if(text.isEmpty()){
            throw new UserException("place a valide text");
        }
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake data"));
        Reel reel=reelRepository.findById(id).orElseThrow(()->new UserException("reels is missing"));
        ReelsComment reelsComment=new ReelsComment();
        reelsComment.setReel(reel);
        reelsComment.setUser(user);
        reelsComment.setText(text);
        ReelsComment reelsComment1=reelsCommentRepository.save(reelsComment);
        reel.getComments().add(reelsComment1);
        reelRepository.save(reel);
        return ResponseEntity.ok(reelsComment1);
    }
    public ResponseEntity<?> deleteCommentFromReels(int id,int reelsId){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email= authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake jwt"));
        Reel reel=reelRepository.findById(id).orElseThrow(()->new UserException("required reels not found"));
        ReelsComment reelsComment=reelsCommentRepository.findByIdAndUserAndReel(id,user,reel).orElseThrow(()->new UserException("require data not found"));
        reel.getComments().remove(reelsComment);
        reelRepository.save(reel);
        return ResponseEntity.ok("comment deleted sucessfully");
    }
    public ResponseEntity<?> getReelsByUser(int id){
        System.out.println(id);
        User user=userRepository.findById(id).orElseThrow(()->new UserException("user not found"));
        List<Reel> reelList=reelRepository.findByUser(user);
        return ResponseEntity.ok(reelList);
    }
    public ResponseEntity<?> getAllMyReels(){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("required user not found"));
        List<Reel> reelList=reelRepository.findByUser(user);
        return ResponseEntity.ok(reelList);
    }
    public ResponseEntity<?> getReelsById(int id){
        Reel reel=reelRepository.findById(id).orElseThrow(()->new UserException("reels is missing"));
        return ResponseEntity.ok(reel);
    }
    public ResponseEntity<?> getReelsCommeny(int id){
        List<ReelsComment> reelsCommentList=reelsCommentRepository.findByReelId(id);
        return ResponseEntity.ok(reelsCommentList);
    }
}
