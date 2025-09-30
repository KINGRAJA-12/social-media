package com.example.skr.socialMedia.dtos;

import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class ProfileDto {
    private MultipartFile file;
}
