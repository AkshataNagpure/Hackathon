package com.cleantrack.config;

import com.cleantrack.entity.Role;
import com.cleantrack.entity.User;
import com.cleantrack.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Creates the three demo accounts the frontend used to hard-code (password: "password"). */
@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final UserRepository users;
    private final PasswordEncoder encoder;

    public DataSeeder(UserRepository users, PasswordEncoder encoder) {
        this.users = users;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        seed("Demo Admin", "admin@cleantrack.demo", "9999999991", Role.ADMIN);
        seed("Demo Worker", "worker@cleantrack.demo", "9999999999", Role.WORKER);
        seed("Demo Citizen", "citizen@cleantrack.demo", "9999999992", Role.CITIZEN);
    }

    private void seed(String name, String email, String phone, Role role) {
        if (!users.existsByEmail(email)) {
            users.save(new User(name, email, phone, encoder.encode("password"), role));
            log.info("Created demo {} account: {} / password", role, email);
        }
    }
}
