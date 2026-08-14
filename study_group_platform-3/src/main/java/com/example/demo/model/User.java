package com.example.demo.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users")
@Data
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    
    @Column(unique = true)
    private String email;
    
    private String password;
    private String university;
    private Integer passingYear;
    @Lob // Use @Lob for large strings like Base64 images
    @Column(columnDefinition = "LONGTEXT")
    private String profilePic;

    private double gpa;
   
}