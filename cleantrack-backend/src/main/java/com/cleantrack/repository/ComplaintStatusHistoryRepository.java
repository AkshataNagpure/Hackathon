package com.cleantrack.repository;

import com.cleantrack.entity.Complaint;
import com.cleantrack.entity.ComplaintStatusHistory;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintStatusHistoryRepository extends JpaRepository<ComplaintStatusHistory, Long> {
    List<ComplaintStatusHistory> findByComplaintOrderByIdAsc(Complaint complaint);
}
