package com.example.skr.socialMedia.repositories;

import com.example.skr.socialMedia.models.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PostRepository extends JpaRepository<Post,Integer> {
    @Query("select p from Post p where p.userId.id=:id")
    List<Post> findByUserId(int id);
}
