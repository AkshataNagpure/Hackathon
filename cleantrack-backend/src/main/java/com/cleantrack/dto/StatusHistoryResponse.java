package com.cleantrack.dto;

import com.cleantrack.entity.ComplaintStatusHistory;
import java.time.LocalDateTime;

public record StatusHistoryResponse(String previousStatus, String newStatus, String updatedBy, LocalDateTime updatedAt) {
    public static StatusHistoryResponse from(ComplaintStatusHistory h) {
        return new StatusHistoryResponse(
                h.getPreviousStatus() == null ? null : h.getPreviousStatus().name(),
                h.getNewStatus().name(),
                h.getUpdatedBy() == null ? null : h.getUpdatedBy().getName(),
                h.getUpdatedAt());
    }
}
