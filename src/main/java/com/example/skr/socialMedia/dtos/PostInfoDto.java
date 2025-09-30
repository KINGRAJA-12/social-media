package com.example.skr.socialMedia.dtos;

import com.example.skr.socialMedia.models.Comment;
import com.example.skr.socialMedia.models.Post;
import lombok.Data;

import java.util.List;

@Data
public class PostInfoDto {
    Post post;
    List<Comment> commentList;
}
