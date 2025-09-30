package com.example.skr.socialMedia.models;

import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
public class Reel {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @Column(nullable = false)
    private String videoUrl;
    @Column(nullable = false)
    private String thumnailUrl;
    private String describtion;
    @Column(nullable = false)
    private String videoPublicId;
    @Column(nullable = false)
    private String thumnailPublicId;
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
    @ManyToMany
    private List<User> likes;
    @OneToMany(mappedBy = "reel",orphanRemoval = true,cascade =CascadeType.ALL)
    private List<ReelsComment> comments;
}
