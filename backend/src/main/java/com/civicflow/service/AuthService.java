
package com.civicflow.service;

import com.civicflow.entity.User;
import com.civicflow.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public User registerCitizen(
            String fullName,
            String email,
            String password) {

        if (userRepository.existsByEmail(email)) {
            throw new IllegalArgumentException(
                "Email is already registered");
        }

        User user = new User();

        user.setFullName(fullName);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(password));
        user.setRole(User.Role.CITIZEN);

        return userRepository.save(user);
    }
public User getUserByEmail(String email) {
    return userRepository.findByEmail(email)
        .orElseThrow(() ->
            new IllegalArgumentException("User not found"));
}
}
