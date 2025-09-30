package com.example.skr.socialMedia.repositories;

import com.example.skr.socialMedia.models.Comment;
import com.example.skr.socialMedia.models.Post;
import com.example.skr.socialMedia.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CommentRepository extends JpaRepository<Comment,Integer> {
    Optional<Comment> findByIdAndUserAndPost(int id, User user, Post post);
    List<Comment> findByPostId(int id);
}
