package com.example.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.entity.Blog;
import com.example.repository.BlogRepo;

@Service
public class BlogService {
	
	@Autowired
	BlogRepo brepo;
	
	public String save(Blog b)
	{
		brepo.save(b);
		return "Blog added successfully";
	}
	public List<Blog>findall()
	{
		return brepo.findAll();
	}

}
