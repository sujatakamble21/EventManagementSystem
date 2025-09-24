package com.example.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.entity.RegisterEvent;
import com.example.service.RegisterEventService;

@RequestMapping("/event")
@RestController
@CrossOrigin
public class RegisterEventController {
	
	@Autowired
	RegisterEventService eser;
	
	@PostMapping("/register")
    public ResponseEntity<String> registerEvent(@RequestBody RegisterEvent event) {
        String result = eser.save(event);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllEvents() {
        return ResponseEntity.ok(eser.findall());
    }
    
    @GetMapping("/total")
    public long getTotalEvent() {
        return eser.getTotalEvents();
    }
	

}
