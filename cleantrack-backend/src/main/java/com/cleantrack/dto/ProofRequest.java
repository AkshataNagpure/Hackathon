package com.cleantrack.dto;

import jakarta.validation.constraints.NotBlank;

public record ProofRequest(@NotBlank(message = "Proof image is required") String image) {
}
