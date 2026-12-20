package com.cleantrack.controller;

import com.cleantrack.dto.*;
import com.cleantrack.service.AuthService;
import com.cleantrack.service.ComplaintService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaints;
    private final AuthService auth;

    public ComplaintController(ComplaintService complaints, AuthService auth) {
        this.complaints = complaints;
        this.auth = auth;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ComplaintResponse create(@Valid @RequestBody CreateComplaintRequest req, Authentication a) {
        return complaints.create(auth.currentUser(a.getName()), req);
    }

    @GetMapping("/my")
    public List<ComplaintResponse> my(Authentication a) {
        return complaints.myComplaints(auth.currentUser(a.getName()));
    }

    @GetMapping("/{id}")
    public ComplaintResponse get(@PathVariable Long id, Authentication a) {
        return complaints.get(id, auth.currentUser(a.getName()));
    }

    @GetMapping("/{id}/history")
    public List<StatusHistoryResponse> history(@PathVariable Long id, Authentication a) {
        return complaints.historyOf(id, auth.currentUser(a.getName()));
    }
}
