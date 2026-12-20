package com.cleantrack.dto;

import jakarta.validation.constraints.NotBlank;

public record PriorityRequest(@NotBlank(message = "Priority is required") String priority) {
}
