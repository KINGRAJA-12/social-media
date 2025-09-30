package com.example.skr.socialMedia.repositories;

import com.example.skr.socialMedia.models.Profile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ProfileRespository extends JpaRepository<Profile,Integer> {
    Optional<Profile> findByFileName(String fileName);
}
