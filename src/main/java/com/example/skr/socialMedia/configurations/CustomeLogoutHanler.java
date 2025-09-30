package com.example.skr.socialMedia.configurations;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.logout.LogoutHandler;

@Configuration
public class CustomeLogoutHanler implements LogoutHandler {
    @Override
    public void logout(HttpServletRequest request, HttpServletResponse response, Authentication authentication) {
        String header=request.getHeader("Authorization");
        if(header!=null&&header.startsWith("Bearer")){
            response.setHeader("Authorization","");
        }
    }
}
