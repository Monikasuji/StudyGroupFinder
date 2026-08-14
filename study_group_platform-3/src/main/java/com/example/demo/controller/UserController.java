package com.example.demo.controller;


import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.User;
import com.example.demo.service.UserService;

@RestController
@RequestMapping("/api/auth")
public class UserController {

    @Autowired
    private UserService authService; // Inject Service instead of Repository

    @PostMapping("/signup")
    public ResponseEntity<?> register(@RequestBody User user) {
        String result = authService.registerUser(user);
        
        if (result.equals("Success")) {
            return ResponseEntity.ok(Map.of("message", "Registration successful!"));
        } else {
            return ResponseEntity.badRequest().body(Map.of("message", result));
        }
    }

    @PostMapping("/signin")
    public ResponseEntity<?> login(@RequestBody Map<String, String> loginData) {
        var user = authService.loginUser(loginData.get("email"), loginData.get("password"));

        if (user.isPresent()) {
            return ResponseEntity.ok(Map.of("message", "Welcome back, " + user.get().getName()));
        } else {
            return ResponseEntity.status(401).body(Map.of("message", "Invalid credentials"));
        }
    }
    
    
 // ADD THIS METHOD
    @GetMapping("/profile/{email}")
    public ResponseEntity<?> getUserProfile(@PathVariable String email) {
        var user = authService.findUserByEmail(email); // Ensure this method exists in your UserService

        if (user.isPresent()) {
            // Returns the full user object (including name and profilePic)
            return ResponseEntity.ok(user.get());
        } else {
            return ResponseEntity.status(404).body(Map.of("message", "User not found"));
        }
    }
    
    
    @PutMapping("/update")
    public ResponseEntity<?> updateProfile(@RequestBody User updatedUser) {
        boolean success = authService.updateUser(updatedUser);
        if (success) {
            return ResponseEntity.ok(Map.of("message", "Profile updated successfully"));
        } else {
            return ResponseEntity.status(404).body(Map.of("message", "User not found"));
        }
    }
}