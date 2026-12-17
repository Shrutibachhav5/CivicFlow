
package com.civicflow.service;

import com.civicflow.entity.User;
import com.civicflow.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class OfficerService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public OfficerService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User createOfficer(
            String fullName,
            String email,
            String password) {

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                    "Email is already registered");
        }

        User officer = new User();
        officer.setFullName(fullName);
        officer.setEmail(email);
        officer.setPassword(passwordEncoder.encode(password));
        officer.setRole(User.Role.OFFICER);

        return userRepository.save(officer);
    }
}
