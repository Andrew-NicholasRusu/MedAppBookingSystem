package com.healthcenter.booking.service;

import com.healthcenter.booking.dto.AppointmentDto;
import com.healthcenter.booking.dto.BookAppointmentRequest;
import com.healthcenter.booking.dto.DashboardSummaryDto;

import java.util.List;

public interface AppointmentService {

    // Patient operations
    AppointmentDto bookAppointment(String patientUsername, BookAppointmentRequest request);
    List<AppointmentDto> getAppointmentsForPatient(String patientUsername);
    AppointmentDto cancelAppointment(Long appointmentId, String patientUsername);
    DashboardSummaryDto getPatientSummary(String patientUsername);

    // Doctor operations
    List<AppointmentDto> getAppointmentsForDoctor(String doctorUsername);
    DashboardSummaryDto getDoctorSummary(String doctorUsername);

    // Admin operations
    List<AppointmentDto> getAllAppointments();
    DashboardSummaryDto getAdminSummary();
}
