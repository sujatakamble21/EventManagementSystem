package com.example.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.entity.AddService;

@Repository
public interface AddServiceRepo extends JpaRepository<AddService, Long> {

}
