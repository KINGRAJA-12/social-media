package com.example.skr.socialMedia.dtos;

import jakarta.persistence.Column;
import lombok.Data;

@Data
public class MessageDto {
    @Column(nullable = false)
    private int receiverid;
    @Column(nullable = false)
    private String text;
}
