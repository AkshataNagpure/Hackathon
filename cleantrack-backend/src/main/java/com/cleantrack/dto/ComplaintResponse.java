package com.cleantrack.dto;

import com.cleantrack.entity.Complaint;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

/**
 * Flat JSON shape that matches what the React pages already used in localStorage
 * (image, proofImage, citizenName, workerName, ...).
 */
public record ComplaintResponse(
        Long id,
        String title,
        String description,
        String category,
        String address,
        Double latitude,
        Double longitude,
        String image,
        String proofImage,
        String status,
        String priority,
        Long citizenId,
        String citizenName,
        Long workerId,
        String workerName,
        String createdAt) {

    private static final DateTimeFormatter FMT =
            DateTimeFormatter.ofPattern("dd MMM yyyy, hh:mm a", Locale.ENGLISH);

    public static ComplaintResponse from(Complaint c) {
        return new ComplaintResponse(
                c.getId(), c.getTitle(), c.getDescription(), c.getCategory(), c.getAddress(),
                c.getLatitude(), c.getLongitude(),
                c.getImageUrl(), c.getProofImage(),
                c.getStatus().name(), c.getPriority(),
                c.getCitizen().getId(), c.getCitizen().getName(),
                c.getWorker() == null ? null : c.getWorker().getId(),
                c.getWorker() == null ? "" : c.getWorker().getName(),
                c.getCreatedAt().format(FMT));
    }
}
