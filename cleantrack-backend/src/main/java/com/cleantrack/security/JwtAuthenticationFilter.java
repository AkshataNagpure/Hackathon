
package com.cleantrack.security;

import com.cleantrack.entity.User;
import com.cleantrack.repository.UserRepository;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import java.io.IOException;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtService jwtService;
    private final UserRepository userRepository;

    public JwtAuthenticationFilter(
            JwtService jwtService,
            UserRepository userRepository) {

        this.jwtService = jwtService;
        this.userRepository = userRepository;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain chain) throws ServletException, IOException {

        String header = request.getHeader("Authorization");

        System.out.println("REQUEST: " + request.getMethod()
                + " " + request.getRequestURI());

        System.out.println("AUTH HEADER PRESENT: " + (header != null));

        if (header != null && header.startsWith("Bearer ")
                && SecurityContextHolder.getContext().getAuthentication() == null) {

            try {
                String email = jwtService.extractEmail(header.substring(7));

                System.out.println("JWT EMAIL: " + email);

                User user = userRepository.findByEmail(email).orElse(null);

                if (user != null) {

                    var auth = new UsernamePasswordAuthenticationToken(
                            user.getEmail(),
                            null,
                            List.of(new SimpleGrantedAuthority(
                                    "ROLE_" + user.getRole().name()
                            ))
                    );

                    SecurityContextHolder.getContext().setAuthentication(auth);

                    System.out.println("AUTHENTICATED USER: " + user.getEmail());
                    System.out.println("USER ROLE: " + user.getRole().name());

                } else {
                    System.out.println("JWT USER NOT FOUND IN DATABASE");
                }

            } catch (JwtException | IllegalArgumentException e) {

                System.out.println("JWT ERROR: " + e.getMessage());

            }
        }

        chain.doFilter(request, response);
    }
}
