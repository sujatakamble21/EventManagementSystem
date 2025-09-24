package com.example.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.entity.Media;
import com.example.service.MediaService;

@RestController
@RequestMapping("/media")
@CrossOrigin
public class MediaController {
	
	@Autowired
     MediaService mediaService;

	@PostMapping("/upload")
	public ResponseEntity<String> uploadMedia(
	        @RequestParam("file") MultipartFile file,
	        @RequestParam("category") String category) {

	    try {
	        String message = mediaService.saveMedia(file, category);
	        return ResponseEntity.ok(message);
	    } catch (Exception e) {
	        return ResponseEntity.status(500).body("Upload failed: " + e.getMessage());
	    }
	}


    @GetMapping("/all")
    public ResponseEntity<List<Media>> getAllMedia() {
        List<Media> mediaList = mediaService.getAllMedia();
        return ResponseEntity.ok(mediaList);
    }

}
