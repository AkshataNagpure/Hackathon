package com.cleantrack.dto;

import java.util.List;

public record DashboardResponse(
        long totalComplaints,
        long pending,
        long assigned,
        long inProgress,
        long resolved,
        long totalWorkers,
        long totalCitizens,
        List<ComplaintResponse> recentComplaints) {
}
