package com.example.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.entity.Blog;
import com.example.service.BlogService;

@RestController
@RequestMapping("/blog")
@CrossOrigin
public class BlogController {
	
	@Autowired
	BlogService bser;
	
	@PostMapping("/add")
    public ResponseEntity<String> addBlog(@RequestBody Blog b) {
        String result = bser.save(b);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllblog() {
        return ResponseEntity.ok(bser.findall());
    }

}
