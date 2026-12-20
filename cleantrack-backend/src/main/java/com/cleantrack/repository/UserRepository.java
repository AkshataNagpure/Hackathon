package com.cleantrack.repository;

import com.cleantrack.entity.Role;
import com.cleantrack.entity.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    List<User> findByRoleOrderByIdAsc(Role role);
    long countByRole(Role role);
}
