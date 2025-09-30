package com.example.skr.socialMedia.services;

import com.example.skr.socialMedia.dtos.CommentDto;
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
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class CommentServices {
    @Autowired
    private CommentRepository commentRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PostRepository postRepository;
    public ResponseEntity<?> addComments(int id, String text){
        Authentication authentication= SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake credential"));
        Post post=postRepository.findById(id).orElseThrow(()->new UserException("Required post is missing"));
        if(text.isEmpty()){
            throw new UserException("please enter valid comment");
        }
        Comment comment=new Comment();

        comment.setPost(post);
        comment.setText(text);
        comment.setUser(user);
        Comment saveComment=commentRepository.save(comment);
        post.getComments().add(comment);
        return ResponseEntity.ok(saveComment);
    }
    @Transactional
    public ResponseEntity<?> deleteComment(int id,int postId){
        Authentication authentication=SecurityContextHolder.getContext().getAuthentication();
        String email=authentication.getName();
        User user=userRepository.findByEmail(email).orElseThrow(()->new UserException("fake jwt bro.."));
        Post post=postRepository.findById(postId).orElseThrow(()->new UserException("require post also not found"));
        Comment comment=commentRepository.findByIdAndUserAndPost(id,user,post)
                .orElseThrow(()->new UserException("The text cannot found"));
        post.getComments().remove(comment);
        postRepository.save(post);
        return ResponseEntity.ok("comment removed sucessfully");

    }
    public ResponseEntity<?> getCommentByPostId(int id){
        List<Comment> commentList=commentRepository.findByPostId(id);
        return ResponseEntity.ok(commentList);
    }
}
