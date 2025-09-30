package com.example.skr.socialMedia.repositories;

import com.example.skr.socialMedia.models.Gemini;
import com.example.skr.socialMedia.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Repository
public interface GeminiRepository extends JpaRepository<Gemini,Integer> {
    List<Gemini> findByUser(User user);
}
