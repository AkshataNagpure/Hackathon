package com.cleantrack.dto;

import jakarta.validation.constraints.NotBlank;

public record CreateComplaintRequest(
        @NotBlank(message = "Title is required") String title,
        @NotBlank(message = "Description is required") String description,
        @NotBlank(message = "Category is required") String category,
        @NotBlank(message = "Address is required") String address,
        Double latitude,
        Double longitude,
        String image) {
}
