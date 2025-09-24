package com.example.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.entity.AddService;
import com.example.repository.AddServiceRepo;

@Service
public class AddServiceService {
	
	@Autowired
	AddServiceRepo srepo;
	
	public String save(AddService service)
	{
		srepo.save(service);
		return "Service added successfully";
	}
	public List<AddService>findall()
	{
		return srepo.findAll();
	}
	
	public void deleteService(Long id) {
		srepo.deleteById(id);
    }
	

}
