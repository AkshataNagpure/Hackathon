package com.cleantrack.repository;

import com.cleantrack.entity.Complaint;
import com.cleantrack.entity.ComplaintStatusHistory;
import com.cleantrack.entity.User;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ComplaintStatusHistoryRepository extends JpaRepository<ComplaintStatusHistory, Long> {
    List<ComplaintStatusHistory> findByComplaintOrderByIdAsc(Complaint complaint);
    List<ComplaintStatusHistory> findByUpdatedBy(User updatedBy);
}
