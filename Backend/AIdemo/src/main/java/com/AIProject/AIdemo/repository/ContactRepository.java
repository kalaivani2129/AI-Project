package com.AIProject.AIdemo.repository;

import com.AIProject.AIdemo.model.Contact;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ContactRepository extends JpaRepository<Contact, Long> {
    // No @RestController, no methods needed unless custom queries
}
