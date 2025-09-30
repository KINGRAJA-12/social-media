package com.example.skr.socialMedia.services;

import com.example.skr.socialMedia.models.Profile;
import com.example.skr.socialMedia.repositories.ProfileRespository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Optional;

@Service
public class
FileService {
    String currentDir=System.getProperty("user.dir");
    Path uploadTo= Paths.get(currentDir,"profileImg");
    @Autowired
    private ProfileRespository profileRespository;
//    public byte[] getImg(String filename)throws Exception{
//        Optional<Profile> profile=profileRespository.findByFileName(filename);
//        System.out.println(profile.get().getFileName());
//        if(profile.isEmpty()){
//            return null;
//        }
//        String filePath=profile.get().getUrl().replace("http://localhost:8080/api/file","/profileImg");
//        return Files.readAllBytes(new File(filePath).toPath());
//
//    }
public byte[] getImg(String filename) throws Exception {
    // Look up profile by stored filename
    Optional<Profile> profile = profileRespository.findByFileName(filename);
    if (profile.isEmpty()) {
        throw new RuntimeException("File not found: " + filename);
    }
    // Build actual file system path directly
    Path filePath = uploadTo.resolve(profile.get().getFileName());
    return Files.readAllBytes(filePath);
}


}
