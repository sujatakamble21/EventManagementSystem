package com.example.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.entity.RegisterEvent;
import com.example.repository.RegisterEventRepo;

@Service
public class RegisterEventService {
	
	@Autowired
	RegisterEventRepo erepo;
	
	public String save(RegisterEvent e)
	{
		erepo.save(e);
		return "Event added successfully";
	}
	public List<RegisterEvent>findall()
	{
		return erepo.findAll();
	}
	 public long getTotalEvents() {
	        return erepo.count();  
	    }

}
