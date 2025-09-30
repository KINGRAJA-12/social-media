package com.example.skr.socialMedia.models;

import jakarta.persistence.*;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Entity
@Data
public class Post {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @Column(nullable = false)
    private String postUrl;
    private String describtion;
    private String publicId;
    @ManyToOne
    @JoinColumn(name = "user",nullable = false)
    private User userId;
    @ManyToMany
    private List<User> likes;
    @OneToMany(mappedBy = "post",orphanRemoval = true,cascade =CascadeType.ALL)
    private List<Comment> comments=new ArrayList<>();

}
