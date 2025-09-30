package com.example.skr.socialMedia.models;

import jakarta.persistence.*;
import lombok.Data;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Data
@EntityListeners(AuditingEntityListener.class)
public class Story {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    private String info;
    private String storyImg;
    @Column(nullable = false)
    private String publicId;
    @ManyToOne
    @JoinColumn(name = "user_id",nullable = false)
    private User user;
    @CreatedDate
    private LocalDateTime createTime;

}
