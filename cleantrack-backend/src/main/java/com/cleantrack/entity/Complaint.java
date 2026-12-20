package com.cleantrack.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "complaints")
public class Complaint {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, length = 2000)
    private String description;

    private String category;

    @Column(length = 1000)
    private String address;

    private Double latitude;
    private Double longitude;

    /** Garbage photo (the frontend sends it as a base64 data URL). */
    @Column(name = "image_url", columnDefinition = "LONGTEXT")
    private String imageUrl;

    /** Cleaning proof photo uploaded by the worker. */
    @Column(name = "proof_image", columnDefinition = "LONGTEXT")
    private String proofImage;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ComplaintStatus status = ComplaintStatus.PENDING;

    @Column(nullable = false)
    private String priority = "MEDIUM";

    @ManyToOne(optional = false)
    @JoinColumn(name = "citizen_id")
    private User citizen;

    /** Worker currently assigned (null until the admin assigns one). */
    @ManyToOne
    @JoinColumn(name = "worker_id")
    private User worker;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public Double getLatitude() { return latitude; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public Double getLongitude() { return longitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getProofImage() { return proofImage; }
    public void setProofImage(String proofImage) { this.proofImage = proofImage; }
    public ComplaintStatus getStatus() { return status; }
    public void setStatus(ComplaintStatus status) { this.status = status; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    public User getCitizen() { return citizen; }
    public void setCitizen(User citizen) { this.citizen = citizen; }
    public User getWorker() { return worker; }
    public void setWorker(User worker) { this.worker = worker; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
