package com.example.demo.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.demo.model.Course;
import com.example.demo.model.Enrollment;
import com.example.demo.repository.CourseRepository;
import com.example.demo.repository.EnrollmentRepository;

@Service
public class CourseService {
    @Autowired private CourseRepository courseRepo;
    @Autowired private EnrollmentRepository enrollRepo;

    public List<Course> getAllCourses() { return courseRepo.findAll(); }

    public void enrollUser(String email, Long courseId) {
        if (!enrollRepo.existsByUserEmailAndCourseId(email, courseId)) {
            Enrollment enrollment = new Enrollment();
            enrollment.setUserEmail(email);
            enrollment.setCourse(courseRepo.findById(courseId).orElseThrow());
            enrollRepo.save(enrollment);
        }
    }

    public List<Course> getEnrolledCourses(String email) {
        return enrollRepo.findByUserEmail(email).stream()
                .map(Enrollment::getCourse)
                .collect(Collectors.toList());
    }
}
