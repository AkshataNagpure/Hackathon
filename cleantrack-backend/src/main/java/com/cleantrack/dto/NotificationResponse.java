
package com.cleantrack.dto;

import com.cleantrack.entity.Notification;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

public record NotificationResponse(
        Long id,
        String title,
        String message,
        String type,
        Long complaintId,
        boolean read,
        String createdAt
) {
    private static final DateTimeFormatter FMT =
            DateTimeFormatter.ofPattern(
                    "dd MMM yyyy, hh:mm a", Locale.ENGLISH);

    public static NotificationResponse from(Notification n) {
        return new NotificationResponse(
                n.getId(),
                n.getTitle(),
                n.getMessage(),
                n.getType(),
                n.getComplaintId(),
                n.isRead(),
                n.getCreatedAt().format(FMT)
        );
    }
}
