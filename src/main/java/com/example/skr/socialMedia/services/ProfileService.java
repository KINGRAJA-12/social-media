package com.example.skr.socialMedia.services;

import com.example.skr.socialMedia.exceptions.UserException;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;

@Service
public class ProfileService {
    private final String UPLOAD_DIR="/images";
    public ResponseEntity<?> uploadProfile(MultipartFile file){
        if(file.isEmpty())throw new UserException("Profile picture is missing");
        return ResponseEntity.ok("ok");

    }
}
