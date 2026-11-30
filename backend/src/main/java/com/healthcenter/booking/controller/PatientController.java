package com.healthcenter.booking.controller;

import com.healthcenter.booking.dto.AppointmentDto;
import com.healthcenter.booking.dto.BookAppointmentRequest;
import com.healthcenter.booking.dto.DashboardSummaryDto;
import com.healthcenter.booking.service.AppointmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patient")
public class PatientController {

    private final AppointmentService appointmentService;

    public PatientController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping("/appointments")
    public ResponseEntity<AppointmentDto> bookAppointment(@Valid @RequestBody BookAppointmentRequest request,
                                                          Authentication authentication) {
        String patientUsername = authentication.getName();
        AppointmentDto booked = appointmentService.bookAppointment(patientUsername, request);
        return new ResponseEntity<>(booked, HttpStatus.CREATED);
    }

    @GetMapping("/appointments")
    public ResponseEntity<List<AppointmentDto>> getMyAppointments(Authentication authentication) {
        String patientUsername = authentication.getName();
        return ResponseEntity.ok(appointmentService.getAppointmentsForPatient(patientUsername));
    }

    @PutMapping("/appointments/{id}/cancel")
    public ResponseEntity<AppointmentDto> cancelAppointment(@PathVariable Long id,
                                                            Authentication authentication) {
        String patientUsername = authentication.getName();
        AppointmentDto cancelled = appointmentService.cancelAppointment(id, patientUsername);
        return ResponseEntity.ok(cancelled);
    }

    @GetMapping("/summary")
    public ResponseEntity<DashboardSummaryDto> getPatientSummary(Authentication authentication) {
        String patientUsername = authentication.getName();
        return ResponseEntity.ok(appointmentService.getPatientSummary(patientUsername));
    }
}
