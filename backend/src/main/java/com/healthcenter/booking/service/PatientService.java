package com.healthcenter.booking.service;

import com.healthcenter.booking.entity.Patient;

public interface PatientService {
    Patient getPatientByUsername(String username);
    Patient getPatientById(Long id);
}
