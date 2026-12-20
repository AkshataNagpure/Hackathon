package com.cleantrack.dto;

import jakarta.validation.constraints.*;

public record RegisterRequest(
        @NotBlank(message = "Name is required") String name,
        @NotBlank(message = "Email is required") @Email(message = "Enter a valid email") String email,
        @NotBlank(message = "Phone is required") @Pattern(regexp = "\\d{10}", message = "Enter a valid 10-digit phone number") String phone,
        @NotBlank(message = "Password is required") @Size(min = 6, message = "Password must contain at least 6 characters") String password) {
}
