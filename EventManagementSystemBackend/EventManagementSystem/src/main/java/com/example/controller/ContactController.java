package com.example.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.entity.Contact;
import com.example.service.ContactService;

@RestController
@RequestMapping("/contact")
@CrossOrigin
public class ContactController {
	
	@Autowired
	ContactService cser;
	 @PostMapping("/submit")
	    public ResponseEntity<?> submitContact(@RequestBody Contact contact) {
	        return ResponseEntity.ok(cser.save(contact));
	    }
	 
	 @GetMapping("/all")
	    public ResponseEntity<?> getAll() {
	        return ResponseEntity.ok(cser.findall());
	    }

}
