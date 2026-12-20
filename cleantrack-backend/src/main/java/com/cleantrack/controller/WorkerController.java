package com.cleantrack.controller;

import com.cleantrack.dto.*;
import com.cleantrack.service.AuthService;
import com.cleantrack.service.ComplaintService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/worker")
public class WorkerController {

    private final ComplaintService complaints;
    private final AuthService auth;

    public WorkerController(ComplaintService complaints, AuthService auth) {
        this.complaints = complaints;
        this.auth = auth;
    }

    @GetMapping("/tasks")
    public List<ComplaintResponse> tasks(Authentication a) {
        return complaints.tasksOf(auth.currentUser(a.getName()));
    }

    @PutMapping("/tasks/{id}/start")
    public ComplaintResponse start(@PathVariable Long id, Authentication a) {
        return complaints.start(id, auth.currentUser(a.getName()));
    }

    @PostMapping("/tasks/{id}/proof")
    public ComplaintResponse proof(@PathVariable Long id, @Valid @RequestBody ProofRequest req, Authentication a) {
        return complaints.uploadProof(id, auth.currentUser(a.getName()), req.image());
    }

    @PutMapping("/tasks/{id}/complete")
    public ComplaintResponse complete(@PathVariable Long id, Authentication a) {
        return complaints.complete(id, auth.currentUser(a.getName()));
    }
}
