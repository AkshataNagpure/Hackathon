
package com.cleantrack.service;

import com.cleantrack.dto.*;
import com.cleantrack.entity.*;
import com.cleantrack.exception.ApiException;
import com.cleantrack.repository.*;

import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class ComplaintService {

    private static final Set<String> PRIORITIES =
            Set.of("LOW", "MEDIUM", "HIGH");

    private final ComplaintRepository complaints;
    private final UserRepository users;
    private final AssignmentRepository assignments;
    private final ComplaintStatusHistoryRepository history;
    private final NotificationService notificationService;

    public ComplaintService(
            ComplaintRepository complaints,
            UserRepository users,
            AssignmentRepository assignments,
            ComplaintStatusHistoryRepository history,
            NotificationService notificationService) {

        this.complaints = complaints;
        this.users = users;
        this.assignments = assignments;
        this.history = history;
        this.notificationService = notificationService;
    }

    // ---------------- Citizen ----------------

    public ComplaintResponse create(
            User citizen,
            CreateComplaintRequest req) {

        Complaint c = new Complaint();

        c.setTitle(req.title().trim());
        c.setDescription(req.description().trim());
        c.setCategory(req.category());
        c.setAddress(req.address().trim());
        c.setLatitude(req.latitude());
        c.setLongitude(req.longitude());
        c.setImageUrl(blankToNull(req.image()));
        c.setCitizen(citizen);
        c.setStatus(ComplaintStatus.PENDING);

        c = complaints.save(c);

        history.save(
                new ComplaintStatusHistory(
                        c, null, ComplaintStatus.PENDING, citizen
                )
        );

        // Notify admins about new complaint
        notificationService.notifyAdmins(
                "New Complaint",
                "A new complaint has been submitted: " + c.getTitle(),
                "NEW_COMPLAINT",
                c.getId()
        );

        return ComplaintResponse.from(c);
    }

    @Transactional(readOnly = true)
    public List<ComplaintResponse> myComplaints(User citizen) {

        return complaints.findByCitizenOrderByIdAsc(citizen)
                .stream()
                .map(ComplaintResponse::from)
                .toList();
    }

    @Transactional(readOnly = true)
    public ComplaintResponse get(Long id, User viewer) {

        return ComplaintResponse.from(findVisible(id, viewer));
    }

    @Transactional(readOnly = true)
    public List<StatusHistoryResponse> historyOf(
            Long id, User viewer) {

        Complaint c = findVisible(id, viewer);

        return history.findByComplaintOrderByIdAsc(c)
                .stream()
                .map(StatusHistoryResponse::from)
                .toList();
    }

    // ---------------- Admin ----------------

    @Transactional(readOnly = true)
    public List<ComplaintResponse> all(String status) {

        List<Complaint> list =
                (status == null || status.isBlank())
                        ? complaints.findAllByOrderByIdAsc()
                        : complaints.findByStatusOrderByIdAsc(
                                parseStatus(status));

        return list.stream()
                .map(ComplaintResponse::from)
                .toList();
    }

    public ComplaintResponse assign(
            Long complaintId,
            Long workerId,
            User admin) {

        Complaint c = find(complaintId);

        if (c.getStatus() != ComplaintStatus.PENDING
                && c.getStatus() != ComplaintStatus.ASSIGNED) {

            throw ApiException.conflict(
                    "Only pending or assigned complaints can be (re)assigned");
        }

        User worker = users.findById(workerId)
                .filter(u -> u.getRole() == Role.WORKER)
                .orElseThrow(() ->
                        ApiException.notFound("Worker not found"));

        ComplaintStatus previous = c.getStatus();

        c.setWorker(worker);
        c.setStatus(ComplaintStatus.ASSIGNED);

        assignments.save(new Assignment(c, worker, admin));

        history.save(
                new ComplaintStatusHistory(
                        c, previous, ComplaintStatus.ASSIGNED, admin
                )
        );

        c = complaints.save(c);

        // Notify citizen
        notificationService.send(
                c.getCitizen(),
                "Worker Assigned",
                "Your complaint '" + c.getTitle()
                        + "' has been assigned to a worker.",
                "COMPLAINT_ASSIGNED",
                c.getId()
        );

        // Notify worker
        notificationService.send(
                worker,
                "New Task Assigned",
                "A new task has been assigned to you: "
                        + c.getTitle(),
                "TASK_ASSIGNED",
                c.getId()
        );

        return ComplaintResponse.from(c);
    }

    public ComplaintResponse setPriority(
            Long id, String priority) {

        String p = priority.trim().toUpperCase();

        if (!PRIORITIES.contains(p)) {
            throw ApiException.badRequest(
                    "Priority must be LOW, MEDIUM or HIGH");
        }

        Complaint c = find(id);
        c.setPriority(p);

        return ComplaintResponse.from(complaints.save(c));
    }

    // ---------------- Worker ----------------

    @Transactional(readOnly = true)
    public List<ComplaintResponse> tasksOf(User worker) {

        return complaints.findByWorkerOrderByIdAsc(worker)
                .stream()
                .map(ComplaintResponse::from)
                .toList();
    }

    public ComplaintResponse start(Long id, User worker) {

        Complaint c = ownedTask(id, worker);

        if (c.getStatus() != ComplaintStatus.ASSIGNED) {
            throw ApiException.conflict(
                    "Only ASSIGNED tasks can be started");
        }

        Complaint updated = moveTo(
                c, ComplaintStatus.IN_PROGRESS, worker);

        // Notify citizen
        notificationService.send(
                updated.getCitizen(),
                "Collection Started",
                "Collection has started for your complaint: "
                        + updated.getTitle(),
                "COLLECTION_STARTED",
                updated.getId()
        );

        // Notify admins
        notificationService.notifyAdmins(
                "Collection Started",
                "Worker " + worker.getName()
                        + " has started complaint: "
                        + updated.getTitle(),
                "COLLECTION_STARTED",
                updated.getId()
        );

        return ComplaintResponse.from(updated);
    }

    public ComplaintResponse uploadProof(
            Long id, User worker, String image) {

        Complaint c = ownedTask(id, worker);

        if (c.getStatus() != ComplaintStatus.IN_PROGRESS) {
            throw ApiException.conflict(
                    "Start the task before uploading proof");
        }

        c.setProofImage(image);

        return ComplaintResponse.from(complaints.save(c));
    }

    public ComplaintResponse complete(Long id, User worker) {

        Complaint c = ownedTask(id, worker);

        if (c.getStatus() != ComplaintStatus.IN_PROGRESS) {
            throw ApiException.conflict(
                    "Only IN_PROGRESS tasks can be completed");
        }

        if (c.getProofImage() == null
                || c.getProofImage().isBlank()) {

            throw ApiException.badRequest(
                    "Upload the cleaning proof before marking as resolved");
        }

        Complaint updated = moveTo(
                c, ComplaintStatus.RESOLVED, worker);

        // Notify citizen
        notificationService.send(
                updated.getCitizen(),
                "Complaint Resolved",
                "Your complaint has been resolved! "
                        + "Thank you for helping keep the city clean.",
                "COMPLAINT_RESOLVED",
                updated.getId()
        );

        // Notify admins
        notificationService.notifyAdmins(
                "Task Completed",
                "Worker " + worker.getName()
                        + " completed complaint: "
                        + updated.getTitle(),
                "TASK_COMPLETED",
                updated.getId()
        );

        return ComplaintResponse.from(updated);
    }

    // ---------------- Helpers ----------------

    private Complaint moveTo(
            Complaint c,
            ComplaintStatus next,
            User actor) {

        ComplaintStatus previous = c.getStatus();

        c.setStatus(next);

        history.save(
                new ComplaintStatusHistory(
                        c, previous, next, actor
                )
        );

        return complaints.save(c);
    }

    private Complaint find(Long id) {

        return complaints.findById(id)
                .orElseThrow(() ->
                        ApiException.notFound("Complaint not found"));
    }

    private Complaint ownedTask(Long id, User worker) {

        Complaint c = find(id);

        if (c.getWorker() == null
                || !c.getWorker().getId().equals(worker.getId())) {

            throw ApiException.forbidden(
                    "This task is not assigned to you");
        }

        return c;
    }

    private Complaint findVisible(Long id, User viewer) {

        Complaint c = find(id);

        boolean allowed = switch (viewer.getRole()) {
            case ADMIN -> true;
            case CITIZEN ->
                    c.getCitizen().getId().equals(viewer.getId());
            case WORKER ->
                    c.getWorker() != null
                            && c.getWorker().getId()
                                    .equals(viewer.getId());
        };

        if (!allowed) {
            throw ApiException.forbidden(
                    "You cannot view this complaint");
        }

        return c;
    }

    private ComplaintStatus parseStatus(String s) {

        try {
            return ComplaintStatus.valueOf(
                    s.trim().toUpperCase());

        } catch (IllegalArgumentException e) {
            throw ApiException.badRequest(
                    "Unknown status: " + s);
        }
    }

    private String blankToNull(String s) {

        return (s == null || s.isBlank()) ? null : s;
    }
}
