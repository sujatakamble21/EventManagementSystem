package com.example.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.entity.Contact;
import com.example.repository.ContactRepo;

@Service
public class ContactService {
	
	@Autowired
	ContactRepo crepo;
	
	public String save(Contact contact) {
	    crepo.save(contact);
	    return "Message sent successfully";
	}
	public List<Contact>findall()
	{
		return crepo.findAll();
	}

}
