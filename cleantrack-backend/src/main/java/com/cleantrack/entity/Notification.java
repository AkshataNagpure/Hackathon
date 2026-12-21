
package com.cleantrack.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import jakarta.persistence.Column;

@Entity
@Table(name = "notifications")
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "recipient_id")
    private User recipient;

    private String title;

    @Column(length = 1000)
    private String message;

    private String type;

    private Long complaintId;

    @Column(name = "is_read")
    private boolean read;

    private LocalDateTime createdAt;

    public Notification() {
    }

    public Notification(User recipient, String title, String message,
                        String type, Long complaintId) {
        this.recipient = recipient;
        this.title = title;
        this.message = message;
        this.type = type;
        this.complaintId = complaintId;
    }

    @PrePersist
    public void beforeSave() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }

    public Long getId() {
        return id;
    }

    public User getRecipient() {
        return recipient;
    }

    public String getTitle() {
        return title;
    }

    public String getMessage() {
        return message;
    }

    public String getType() {
        return type;
    }

    public Long getComplaintId() {
        return complaintId;
    }

    public boolean isRead() {
        return read;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setRead(boolean read) {
        this.read = read;
    }
}
