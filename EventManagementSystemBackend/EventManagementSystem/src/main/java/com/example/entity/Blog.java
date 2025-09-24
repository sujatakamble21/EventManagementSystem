package com.example.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;


@Entity
public class Blog {
	@Id  
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	Long id;
	String title;
	
	@Column(length = 1000)
	String description;
	String image;
	public Blog() {
		super();
	}
	public Blog(Long id, String title, String description, String image) {
		super();
		this.id = id;
		this.title = title;
		this.description = description;
		this.image = image;
	}
	public Long getId() {
		return id;
	}
	public void setId(Long id) {
		this.id = id;
	}
	public String getTitle() {
		return title;
	}
	public void setTitle(String title) {
		this.title = title;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public String getImage() {
		return image;
	}
	public void setImage(String image) {
		this.image = image;
	}
	
	

}
