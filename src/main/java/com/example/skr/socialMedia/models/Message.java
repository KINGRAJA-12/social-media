package com.example.skr.socialMedia.models;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.text.DateFormat;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Message {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;
    private String text;
    @ManyToOne
    @JoinColumn(nullable = false,name = "sender")
    private User senderId;
    @ManyToOne
    @JoinColumn(nullable = false,name = "receiver")
    private User receiverId;
    private DateFormat createAt;
}
