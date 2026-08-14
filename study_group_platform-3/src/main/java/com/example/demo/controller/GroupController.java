package com.example.demo.controller;


import com.example.demo.model.Group;
import com.example.demo.repository.GroupRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/groups")
@CrossOrigin(origins = "*") // Allows your frontend to communicate with Spring Boot
public class GroupController {

    @Autowired
    private GroupRepository groupRepository;

    // Fetches all groups for the grid display
    @GetMapping
    public List<Group> getAllGroups() {
        return groupRepository.findAll();
    }

    // Saves the new group created via the modal
    @PostMapping("/create")
    public Group createGroup(@RequestBody Group group) {
        return groupRepository.save(group);
    }
}