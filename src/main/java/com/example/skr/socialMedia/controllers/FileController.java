package com.example.skr.socialMedia.controllers;

import com.example.skr.socialMedia.services.FileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/file")
public class FileController {
    @Autowired
    private FileService fileService;
    @GetMapping("/{fileName}")
    public byte[] getImage(@PathVariable String fileName)throws Exception{
        return fileService.getImg(fileName);
    }
}
