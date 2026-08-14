package com.example.demo.service;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public String registerUser(User user) {
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            return "Email already exists!";
        }
        userRepository.save(user);
        return "Success";
    }

    public Optional<User> loginUser(String email, String password) {
        Optional<User> user = userRepository.findByEmail(email);
        if (user.isPresent() && user.get().getPassword().equals(password)) {
            return user;
        }
        return Optional.empty();
    }
    
    
 // --- NEW METHOD FOR DASHBOARD ---
    /**
     * Finds the user details (Name, Profile Pic, etc.) based on email.
     * This is what dashboard.js calls to replace "Guest" with the real Name.
     */
    public Optional<User> findUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }
    
    
    public boolean updateUser(User updatedData) {
        return userRepository.findByEmail(updatedData.getEmail()).map(user -> {
            user.setName(updatedData.getName());
            user.setUniversity(updatedData.getUniversity());
            user.setPassingYear(updatedData.getPassingYear());
            user.setGpa(updatedData.getGpa());
            user.setProfilePic(updatedData.getProfilePic());
            userRepository.save(user);
            return true;
        }).orElse(false);
    }
}