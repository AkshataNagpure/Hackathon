package com.cleantrack.dto;

import com.cleantrack.entity.User;

public record UserResponse(Long id, String name, String email, String phone, String role) {
    public static UserResponse from(User u) {
        return new UserResponse(u.getId(), u.getName(), u.getEmail(), u.getPhone(), u.getRole().name());
    }
}
