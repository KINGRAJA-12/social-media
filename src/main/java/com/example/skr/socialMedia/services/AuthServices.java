package com.example.skr.socialMedia.services;

import com.example.skr.socialMedia.exceptions.UserException;
import com.example.skr.socialMedia.models.User;
import com.example.skr.socialMedia.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.skr.socialMedia.dtos.userDto;
import java.util.Optional;

@Service
public class AuthServices {
    @Autowired
    private AuthenticationProvider authenticationProvider;
    @Autowired
    private JwtService jwtService;
    @Autowired
    private BCryptPasswordEncoder passwordEncoder;
    @Autowired
    private UserRepository userRepository;
    public ResponseEntity<?> Register(User user) throws Exception {
        if(user.getName().isEmpty() || user.getEmail().isEmpty() || user.getPassword().isEmpty()) {
            throw new UserException("all field is required");
        }
        Optional<User> fetchUser=userRepository.findByEmail(user.getEmail());
        if(fetchUser.isPresent())throw new UserException("email already used");
        User newUser=new User();
        newUser.setEmail(user.getEmail());
        newUser.setName(user.getName());
        newUser.setPassword(passwordEncoder.encode(user.getPassword()));
        User savedUser=userRepository.save(newUser);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
    }
    public ResponseEntity<?> Login(userDto userDto){
       Authentication authentication=authenticationProvider.authenticate(new UsernamePasswordAuthenticationToken(userDto.getEmail(),userDto.getPassword()));
       if(!authentication.isAuthenticated())throw new UserException("Invalid credential");
       String token=jwtService.generateTokem(userDto.getEmail());
       return ResponseEntity.status(200).body(token);

    }

}
