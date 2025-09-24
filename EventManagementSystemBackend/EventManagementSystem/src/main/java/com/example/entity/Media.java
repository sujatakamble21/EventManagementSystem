package com.example.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Media {
	
	    @Id
	    @GeneratedValue(strategy = GenerationType.IDENTITY)
	    Long id;

	     String fileName;
	     String fileType; 
	     String filePath;
	     String category;
		public Media() {
			super();
		}
		public Media(Long id, String fileName, String fileType, String filePath, String category) {
			super();
			this.id = id;
			this.fileName = fileName;
			this.fileType = fileType;
			this.filePath = filePath;
			this.category = category;
		}
		public Long getId() {
			return id;
		}
		public void setId(Long id) {
			this.id = id;
		}
		public String getFileName() {
			return fileName;
		}
		public void setFileName(String fileName) {
			this.fileName = fileName;
		}
		public String getFileType() {
			return fileType;
		}
		public void setFileType(String fileType) {
			this.fileType = fileType;
		}
		public String getFilePath() {
			return filePath;
		}
		public void setFilePath(String filePath) {
			this.filePath = filePath;
		}
		public String getCategory() {
			return category;
		}
		public void setCategory(String category) {
			this.category = category;
		}
	     
		

}
