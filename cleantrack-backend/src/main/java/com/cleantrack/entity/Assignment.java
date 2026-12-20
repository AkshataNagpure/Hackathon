package com.cleantrack.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/** One row each time an admin assigns (or re-assigns) a worker to a complaint. */
@Entity
@Table(name = "assignments")
public class Assignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "complaint_id")
    private Complaint complaint;

    @ManyToOne(optional = false)
    @JoinColumn(name = "worker_id")
    private User worker;

    @ManyToOne
    @JoinColumn(name = "assigned_by")
    private User assignedBy;

    @Column(name = "assigned_at", nullable = false)
    private LocalDateTime assignedAt = LocalDateTime.now();

    public Assignment() {}

    public Assignment(Complaint complaint, User worker, User assignedBy) {
        this.complaint = complaint;
        this.worker = worker;
        this.assignedBy = assignedBy;
    }

    public Long getId() { return id; }
    public Complaint getComplaint() { return complaint; }
    public User getWorker() { return worker; }
    public User getAssignedBy() { return assignedBy; }
    public LocalDateTime getAssignedAt() { return assignedAt; }
}
