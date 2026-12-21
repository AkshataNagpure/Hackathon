package com.cleantrack.repository;

import com.cleantrack.entity.Assignment;
import com.cleantrack.entity.User;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {
    List<Assignment> findByWorker(User worker);
}
