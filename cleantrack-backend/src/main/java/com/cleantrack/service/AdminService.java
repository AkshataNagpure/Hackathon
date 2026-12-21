package com.cleantrack.service;

import com.cleantrack.dto.*;
import com.cleantrack.entity.*;
import com.cleantrack.exception.ApiException;
import com.cleantrack.repository.*;
import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminService {

    private final UserRepository users;
    private final ComplaintRepository complaints;
    private final AssignmentRepository assignments;
    private final ComplaintStatusHistoryRepository history;
    private final NotificationRepository notifications;
    private final PasswordEncoder encoder;

    public AdminService(UserRepository users, ComplaintRepository complaints,
                        AssignmentRepository assignments,
                        ComplaintStatusHistoryRepository history,
                        NotificationRepository notifications,
                        PasswordEncoder encoder) {
        this.users = users;
        this.complaints = complaints;
        this.assignments = assignments;
        this.history = history;
        this.notifications = notifications;
        this.encoder = encoder;
    }

    @Transactional(readOnly = true)
    public List<UserResponse> workers() {
        return users.findByRoleOrderByIdAsc(Role.WORKER).stream().map(UserResponse::from).toList();
    }

    public UserResponse addWorker(AddWorkerRequest req) {
        String email = req.email().trim().toLowerCase();
        if (users.existsByEmail(email)) {
            throw ApiException.conflict("This email is already registered");
        }
        User w = users.save(new User(req.name().trim(), email, req.phone().trim(),
                encoder.encode(req.password()), Role.WORKER));
        return UserResponse.from(w);
    }

    public void deleteWorker(Long workerId, User admin) {
        User worker = users.findById(workerId)
                .filter(user -> user.getRole() == Role.WORKER)
                .orElseThrow(() -> ApiException.notFound("Worker not found"));

        List<Complaint> assignedComplaints = complaints.findByWorkerOrderByIdAsc(worker);
        for (Complaint complaint : assignedComplaints) {
            ComplaintStatus status = complaint.getStatus();
            if (status == ComplaintStatus.ASSIGNED || status == ComplaintStatus.IN_PROGRESS) {
                history.save(new ComplaintStatusHistory(
                        complaint, status, ComplaintStatus.PENDING, admin));
                complaint.setStatus(ComplaintStatus.PENDING);
                if (status == ComplaintStatus.IN_PROGRESS) {
                    complaint.setProofImage(null);
                }
            }
            complaint.setWorker(null);
        }
        complaints.saveAll(assignedComplaints);

        assignments.deleteAll(assignments.findByWorker(worker));

        List<ComplaintStatusHistory> workerHistory = history.findByUpdatedBy(worker);
        workerHistory.forEach(entry -> entry.setUpdatedBy(null));
        history.saveAll(workerHistory);

        notifications.deleteAll(notifications.findByRecipientOrderByCreatedAtDesc(worker));
        users.delete(worker);
    }

    @Transactional(readOnly = true)
    public DashboardResponse dashboard() {
        List<ComplaintResponse> all = complaints.findAllByOrderByIdAsc().stream()
                .map(ComplaintResponse::from).toList();
        List<ComplaintResponse> recent = all.size() <= 5 ? all : all.subList(all.size() - 5, all.size());
        return new DashboardResponse(
                complaints.count(),
                complaints.countByStatus(ComplaintStatus.PENDING),
                complaints.countByStatus(ComplaintStatus.ASSIGNED),
                complaints.countByStatus(ComplaintStatus.IN_PROGRESS),
                complaints.countByStatus(ComplaintStatus.RESOLVED),
                users.countByRole(Role.WORKER),
                users.countByRole(Role.CITIZEN),
                recent);
    }
}
