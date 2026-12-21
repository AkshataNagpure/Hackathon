package com.cleantrack.controller;

import com.cleantrack.dto.*;
import com.cleantrack.service.AdminService;
import com.cleantrack.service.AuthService;
import com.cleantrack.service.ComplaintService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService admin;
    private final ComplaintService complaints;
    private final AuthService auth;

    public AdminController(AdminService admin, ComplaintService complaints, AuthService auth) {
        this.admin = admin;
        this.complaints = complaints;
        this.auth = auth;
    }

    @GetMapping("/dashboard")
    public DashboardResponse dashboard() {
        return admin.dashboard();
    }

    /** Optional filter: /api/admin/complaints?status=PENDING */
    @GetMapping("/complaints")
    public List<ComplaintResponse> complaints(@RequestParam(required = false) String status) {
        return complaints.all(status);
    }

    @PutMapping("/complaints/{id}/assign/{workerId}")
    public ComplaintResponse assign(@PathVariable Long id, @PathVariable Long workerId, Authentication a) {
        return complaints.assign(id, workerId, auth.currentUser(a.getName()));
    }

    @PutMapping("/complaints/{id}/priority")
    public ComplaintResponse priority(@PathVariable Long id, @Valid @RequestBody PriorityRequest req) {
        return complaints.setPriority(id, req.priority());
    }

    @GetMapping("/workers")
    public List<UserResponse> workers() {
        return admin.workers();
    }

    @PostMapping("/workers")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse addWorker(@Valid @RequestBody AddWorkerRequest req) {
        return admin.addWorker(req);
    }

    @DeleteMapping("/workers/{workerId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteWorker(@PathVariable Long workerId, Authentication authentication) {
        admin.deleteWorker(workerId, auth.currentUser(authentication.getName()));
    }
}
