package com.cleantrack.service;

import com.cleantrack.dto.*;
import com.cleantrack.entity.Role;
import com.cleantrack.entity.User;
import com.cleantrack.exception.ApiException;
import com.cleantrack.repository.UserRepository;
import com.cleantrack.security.JwtService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthService(UserRepository users, PasswordEncoder encoder, JwtService jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    /** Public registration always creates a CITIZEN. Workers are created by the admin. */
    public AuthResponse register(RegisterRequest req) {
        String email = req.email().trim().toLowerCase();
        if (users.existsByEmail(email)) {
            throw ApiException.conflict("Email is already registered");
        }
        User user = users.save(new User(req.name().trim(), email, req.phone().trim(),
                encoder.encode(req.password()), Role.CITIZEN));
        return new AuthResponse(jwt.generateToken(user), UserResponse.from(user));
    }

    public AuthResponse login(LoginRequest req) {
        User user = users.findByEmail(req.email().trim().toLowerCase())
                .orElseThrow(() -> ApiException.unauthorized("Invalid email or password"));
        if (!encoder.matches(req.password(), user.getPassword())) {
            throw ApiException.unauthorized("Invalid email or password");
        }
        return new AuthResponse(jwt.generateToken(user), UserResponse.from(user));
    }

    public User currentUser(String email) {
        return users.findByEmail(email)
                .orElseThrow(() -> ApiException.unauthorized("User no longer exists"));
    }
}
