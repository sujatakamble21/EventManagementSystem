package com.example.service;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.entity.Media;
import com.example.repository.MediaRepository;

@Service
public class MediaService {
	
	  @Autowired
	    private MediaRepository mediaRepository;

	 
	    private boolean isAllowedFile(MultipartFile file) {
	        String contentType = file.getContentType();
	        if (contentType == null) return false;

	        return contentType.equalsIgnoreCase("image/jpeg") ||
	               contentType.equalsIgnoreCase("image/jpg") ||
	               contentType.equalsIgnoreCase("image/png") ||
	               contentType.equalsIgnoreCase("image/gif") ||
	               contentType.equalsIgnoreCase("image/bmp") ||
	               contentType.startsWith("video/");  // allows mp4, mov, avi, etc.
	    }

	    
	    public String saveMedia(MultipartFile file, String category) throws Exception {
	        if (file.isEmpty()) {
	            throw new IllegalArgumentException("File is empty.");
	        }

	        if (!isAllowedFile(file)) {
	            throw new IllegalArgumentException("Only image/video files are allowed.");
	        }

	        String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
	        Path uploadPath = Paths.get("media-uploads/images/" + fileName);
	        Files.createDirectories(uploadPath.getParent());
	        Files.write(uploadPath, file.getBytes());

	        Media media = new Media();
	        media.setFileName(fileName);
	        media.setFileType(file.getContentType().startsWith("video") ? "video" : "image");
	        media.setFilePath("/media-uploads/images/" + fileName);
	        media.setCategory(category); 

	        mediaRepository.save(media);

	        return "File uploaded successfully.";
	    }

	    
	    public List<Media> getAllMedia() {
	        return mediaRepository.findAll();
	    }
}
