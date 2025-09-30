package com.example.skr.socialMedia.repositories;

import com.example.skr.socialMedia.models.Story;
import com.example.skr.socialMedia.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StoryRepository extends JpaRepository<Story,Integer> {
    List<Story> findByUser(User user);
}
