package com.healthcenter.booking.service;

import com.healthcenter.booking.dto.DoctorDto;
import java.util.List;

public interface DoctorService {
    List<DoctorDto> getAllDoctors();
    DoctorDto getDoctorById(Long id);
    DoctorDto getDoctorByUsername(String username);
}
