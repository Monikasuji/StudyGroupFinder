package com.example.demo.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.model.Enrollment;

public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {
    List<Enrollment> findByUserEmail(String userEmail);
    boolean existsByUserEmailAndCourseId(String userEmail, Long courseId);
    
    
}
