package com.example.skr.socialMedia.repositories;

import com.example.skr.socialMedia.models.Reel;
import com.example.skr.socialMedia.models.ReelsComment;
import com.example.skr.socialMedia.models.User;
import jakarta.persistence.Entity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReelsCommentRepository extends JpaRepository<ReelsComment,Integer> {
    Optional<ReelsComment> findByIdAndUserAndReel(int id, User user, Reel reel);
    List<ReelsComment> findByReelId(int id);
}
