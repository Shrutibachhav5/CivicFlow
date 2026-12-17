
package com.civicflow.config;

import com.civicflow.entity.User;
import com.civicflow.repository.UserRepository;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminBootstrap {

    @Bean
    CommandLineRunner createInitialAdmin(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            @Value("${CIVICFLOW_ADMIN_EMAIL:}") String email,
            @Value("${CIVICFLOW_ADMIN_PASSWORD:}") String password) {

        return args -> {

            if (email.isBlank() && password.isBlank()) {
                return;
            }

            if (email.isBlank() || password.isBlank()) {
                throw new IllegalStateException(
                        "Both Admin email and password are required");
            }

            if (password.length() < 8 || password.length() > 72) {
                throw new IllegalArgumentException(
                        "Admin password must be 8 to 72 characters");
            }

            boolean adminExists = userRepository.findAll()
                    .stream()
                    .anyMatch(user ->
                            user.getRole() == User.Role.ADMIN);

            if (adminExists) {
                System.out.println("An Admin account already exists.");
                return;
            }

            if (userRepository.existsByEmail(email)) {
                throw new IllegalStateException(
                        "This email is already registered with another role");
            }

            User admin = new User();
            admin.setFullName("CivicFlow Administrator");
            admin.setEmail(email);
            admin.setPassword(passwordEncoder.encode(password));
            admin.setRole(User.Role.ADMIN);

            userRepository.save(admin);

            System.out.println("Initial CivicFlow Admin created successfully.");
        };
    }
}
