package com.example.skr.socialMedia.dtos;

import com.example.skr.socialMedia.models.User;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
public class StoryDto {
    private String info;
    private MultipartFile storyImg;
}
