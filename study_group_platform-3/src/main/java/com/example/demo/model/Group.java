package com.example.demo.model;


import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "study_group")
@Data 
public class Group {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long gid;

    private String gname;        // From document.getElementById('gName')
    private String gdescription; // From document.getElementById('gDesc')
    private Integer gcourseId;   // From document.getElementById('gCourseId')
    private Integer gmaxMembers; // From document.getElementById('gMaxMembers')
    private Boolean gisPrivate;  // From privacy radio button
    private String gcreatedBy;   // From localStorage.getItem("userEmail")
}
