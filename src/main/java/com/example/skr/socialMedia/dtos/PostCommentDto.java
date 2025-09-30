package com.example.skr.socialMedia.dtos;

import com.example.skr.socialMedia.models.Comment;
import com.example.skr.socialMedia.models.Post;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class PostCommentDto {
    public Post post;
    public List<Comment> commentList;
}
