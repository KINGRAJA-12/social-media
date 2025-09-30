package com.example.skr.socialMedia.models;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Comment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;
    @ManyToOne
    @JoinColumn(name = "user",nullable = false)
    private User user;
    @Column(nullable = false)
    private String text;
    @ManyToOne
    @JoinColumn(name = "post",nullable = false)
    @JsonIgnore
    private Post post;

}
