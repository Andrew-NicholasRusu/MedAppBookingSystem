package com.healthcenter.booking.service.impl;

import com.healthcenter.booking.entity.Patient;
import com.healthcenter.booking.exception.ResourceNotFoundException;
import com.healthcenter.booking.repository.PatientRepository;
import com.healthcenter.booking.service.PatientService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PatientServiceImpl implements PatientService {

    private final PatientRepository patientRepository;

    public PatientServiceImpl(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    @Override
    public Patient getPatientByUsername(String username) {
        return patientRepository.findByUserUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Patient profile not found for user: " + username));
    }

    @Override
    public Patient getPatientById(Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Patient not found with ID: " + id));
    }
}
