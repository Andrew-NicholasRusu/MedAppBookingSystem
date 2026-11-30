package com.healthcenter.booking.controller;

import com.healthcenter.booking.dto.AppointmentDto;
import com.healthcenter.booking.dto.DashboardSummaryDto;
import com.healthcenter.booking.service.AppointmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AppointmentService appointmentService;

    public AdminController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @GetMapping("/appointments")
    public ResponseEntity<List<AppointmentDto>> getAllAppointments() {
        return ResponseEntity.ok(appointmentService.getAllAppointments());
    }

    @GetMapping("/summary")
    public ResponseEntity<DashboardSummaryDto> getAdminSummary() {
        return ResponseEntity.ok(appointmentService.getAdminSummary());
    }
}
