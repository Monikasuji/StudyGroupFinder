package com.example.demo.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.model.Course;
import com.example.demo.service.CourseService;


@RestController
@RequestMapping("/api")
@CrossOrigin("*")
public class CourseController {

    @Autowired private CourseService service;
    
    

    @GetMapping("/courses")
    public List<Course> getCourses() { return service.getAllCourses(); }

    @PostMapping("/enroll")
    public ResponseEntity<String> enroll(@RequestBody Map<String, Object> payload) {
        String email = (String) payload.get("email");
        Long courseId = Long.valueOf(payload.get("courseId").toString());
        service.enrollUser(email, courseId);
        return ResponseEntity.ok("Enrolled successfully");
    }

    @GetMapping("/my-courses/{email}")
    public List<Course> getMyCourses(@PathVariable String email) {
        return service.getEnrolledCourses(email);
    }
    
   
}