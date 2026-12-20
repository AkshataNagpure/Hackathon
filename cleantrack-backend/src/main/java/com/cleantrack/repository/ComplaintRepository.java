package com.cleantrack.repository;

import com.cleantrack.entity.Complaint;
import com.cleantrack.entity.ComplaintStatus;
import com.cleantrack.entity.User;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {
    // Lists are oldest-first because the React pages reverse them for display.
    List<Complaint> findAllByOrderByIdAsc();
    List<Complaint> findByStatusOrderByIdAsc(ComplaintStatus status);
    List<Complaint> findByCitizenOrderByIdAsc(User citizen);
    List<Complaint> findByWorkerOrderByIdAsc(User worker);
    long countByStatus(ComplaintStatus status);
}
