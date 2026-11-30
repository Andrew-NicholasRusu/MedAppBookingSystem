package com.healthcenter.booking.controller;

import com.healthcenter.booking.dto.AppointmentDto;
import com.healthcenter.booking.dto.DashboardSummaryDto;
import com.healthcenter.booking.service.AppointmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/doctor")
public class DoctorController {

    private final AppointmentService appointmentService;

    public DoctorController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @GetMapping("/appointments")
    public ResponseEntity<List<AppointmentDto>> getAssignedAppointments(Authentication authentication) {
        String doctorUsername = authentication.getName();
        return ResponseEntity.ok(appointmentService.getAppointmentsForDoctor(doctorUsername));
    }

    @GetMapping("/summary")
    public ResponseEntity<DashboardSummaryDto> getDoctorSummary(Authentication authentication) {
        String doctorUsername = authentication.getName();
        return ResponseEntity.ok(appointmentService.getDoctorSummary(doctorUsername));
    }
}
