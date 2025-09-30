package com.example.skr.socialMedia.repositories;

import com.example.skr.socialMedia.models.Reel;
import com.example.skr.socialMedia.models.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReelRepository extends JpaRepository<Reel,Integer> {
    Optional<Reel> findByIdAndUser(int id, User user);
    List<Reel> findByUser(User user);
}
