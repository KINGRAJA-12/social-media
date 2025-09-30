package com.example.skr.socialMedia.services;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import com.example.skr.socialMedia.exceptions.UserException;
import com.example.skr.socialMedia.models.Comment;
import com.example.skr.socialMedia.models.Post;
import com.example.skr.socialMedia.models.User;
import com.example.skr.socialMedia.repositories.CommentRepository;
import com.example.skr.socialMedia.repositories.PostRepository;
import com.example.skr.socialMedia.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@Service
public class PostService {
    @Autowired
    private CommentRepository commentRepository;
    @Autowired
    private PostRepository postRepository;
    @Autowired
    private Cloudinary cloudinary;
    @Autowired
    private UserRepository userRepository;
    public ResponseEntity<?> uploadPost(MultipartFile file,String text)throws Exception{
        Authentication authentication= SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("user not found"));
        if(file.isEmpty()){
            throw new UserException("please select the post image");
        }
        Map<String, Object> result;
        try {
            result = cloudinary.uploader().upload(
                    file.getBytes(),
                    ObjectUtils.asMap("folder", "socialMedia")
            );
        } catch (Exception e) {
            throw new UserException("Failed to upload image to Cloudinary");
        }
        String securlUrl=result.get("secure_url").toString();
        String publicId=result.get("public_id").toString();
        if(securlUrl.isEmpty()||publicId.isEmpty()){
            throw new UserException("failed to upload");
        }
        Post newPost=new Post();
        newPost.setPostUrl(securlUrl);
        newPost.setPublicId(publicId);
        if(text.isEmpty()){
            newPost.setDescribtion(null);
        }
        else {
            newPost.setDescribtion(text);
        }
        newPost.setUserId(user);
        Post savedPost=postRepository.save(newPost);
        return ResponseEntity.ok(savedPost);


    }
    public ResponseEntity<?> getAllPost(){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake credential"));
        List<Post> postList=postRepository.findByUserId(user.getId()).reversed();
        return ResponseEntity.ok(postList);
    }
    public ResponseEntity<?> deletePost(int id)throws Exception{
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        Post post=postRepository.findById(id).orElseThrow(()->new UserException("No such post found"));
        if(!post.getUserId().getEmail().equals(email)){
            throw new UserException("You cannot delete this post");
        }
        Map<String,Object> result=cloudinary.uploader().destroy(post.getPublicId(),ObjectUtils.emptyMap());
        if(!result.get("result").toString().equals("ok")){
            throw new UserException("failed to delete");
        }
        postRepository.delete(post);
        return ResponseEntity.ok("post deleted succesfully");
    }
    public ResponseEntity<?> getAllLatestPost(){
        List<Post> post=postRepository.findAll().reversed();
        return ResponseEntity.ok(post);
    }
    public ResponseEntity<?> getPostById(int id){
        Post post=postRepository.findById(id).orElseThrow(()->new UserException("post not found"));
        return ResponseEntity.ok(post);
    }
    public ResponseEntity<?> getPostByUserId(int id){
        List<Post> post=postRepository.findByUserId(id);
        return ResponseEntity.ok(post);
    }
}
