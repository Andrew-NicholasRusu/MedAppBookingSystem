package com.healthcenter.booking.service.impl;

import com.healthcenter.booking.dto.AppointmentDto;
import com.healthcenter.booking.dto.BookAppointmentRequest;
import com.healthcenter.booking.dto.DashboardSummaryDto;
import com.healthcenter.booking.entity.Appointment;
import com.healthcenter.booking.entity.Doctor;
import com.healthcenter.booking.entity.Patient;
import com.healthcenter.booking.exception.BadRequestException;
import com.healthcenter.booking.exception.ResourceNotFoundException;
import com.healthcenter.booking.repository.AppointmentRepository;
import com.healthcenter.booking.repository.DoctorRepository;
import com.healthcenter.booking.repository.PatientRepository;
import com.healthcenter.booking.service.AppointmentService;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public AppointmentServiceImpl(AppointmentRepository appointmentRepository,
                                  PatientRepository patientRepository,
                                  DoctorRepository doctorRepository) {
        this.appointmentRepository = appointmentRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    @Override
    public AppointmentDto bookAppointment(String patientUsername, BookAppointmentRequest request) {
        Patient patient = patientRepository.findByUserUsername(patientUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Patient profile not found for user: " + patientUsername));

        Doctor doctor = doctorRepository.findById(request.getDoctorId())
                .orElseThrow(() -> new ResourceNotFoundException("Doctor not found with ID: " + request.getDoctorId()));

        if (request.getAppointmentDate().isBefore(LocalDate.now())) {
            throw new BadRequestException("Appointment date cannot be in the past");
        }

        Appointment appointment = new Appointment();
        appointment.setPatient(patient);
        appointment.setDoctor(doctor);
        appointment.setAppointmentDate(request.getAppointmentDate());
        appointment.setAppointmentTime(request.getAppointmentTime());
        appointment.setStatus("Scheduled");
        appointment.setNotes(request.getNotes());

        Appointment saved = appointmentRepository.save(appointment);
        return mapToDto(saved);
    }

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentDto> getAppointmentsForPatient(String patientUsername) {
        return appointmentRepository.findByPatientUserUsernameOrderByAppointmentDateAscAppointmentTimeAsc(patientUsername)
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    public AppointmentDto cancelAppointment(Long appointmentId, String patientUsername) {
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment not found with ID: " + appointmentId));

        // Horizontal authorization check: ensure the appointment belongs to the logged-in patient
        if (!appointment.getPatient().getUser().getUsername().equals(patientUsername)) {
            throw new AccessDeniedException("Forbidden: You can only cancel your own appointments.");
        }

        if ("Cancelled".equalsIgnoreCase(appointment.getStatus())) {
            throw new BadRequestException("Appointment is already cancelled");
        }

        appointment.setStatus("Cancelled");
        Appointment updated = appointmentRepository.save(appointment);
        return mapToDto(updated);
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardSummaryDto getPatientSummary(String patientUsername) {
        Patient patient = patientRepository.findByUserUsername(patientUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Patient profile not found for user: " + patientUsername));

        long appointmentCount = appointmentRepository.countByPatientId(patient.getId());
        long doctorCount = doctorRepository.count();

        DashboardSummaryDto summary = new DashboardSummaryDto();
        summary.addMetric("myAppointments", appointmentCount);
        summary.addMetric("doctors", doctorCount);
        return summary;
    }

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentDto> getAppointmentsForDoctor(String doctorUsername) {
        return appointmentRepository.findByDoctorUserUsernameOrderByAppointmentDateAscAppointmentTimeAsc(doctorUsername)
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardSummaryDto getDoctorSummary(String doctorUsername) {
        Doctor doctor = doctorRepository.findByUserUsername(doctorUsername)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor profile not found for user: " + doctorUsername));

        long todayAppointments = appointmentRepository.countByDoctorIdAndAppointmentDate(doctor.getId(), LocalDate.now());
        long totalPatients = appointmentRepository.countDistinctPatientsByDoctorId(doctor.getId());

        DashboardSummaryDto summary = new DashboardSummaryDto();
        summary.addMetric("todayAppointments", todayAppointments);
        summary.addMetric("totalPatients", totalPatients);
        return summary;
    }

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentDto> getAllAppointments() {
        return appointmentRepository.findAllByOrderByAppointmentDateDescAppointmentTimeAsc()
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardSummaryDto getAdminSummary() {
        long totalAppointments = appointmentRepository.count();
        long totalPatients = patientRepository.count();
        long totalDoctors = doctorRepository.count();

        DashboardSummaryDto summary = new DashboardSummaryDto();
        summary.addMetric("totalAppointments", totalAppointments);
        summary.addMetric("patients", totalPatients);
        summary.addMetric("doctors", totalDoctors);
        return summary;
    }

    private AppointmentDto mapToDto(Appointment appointment) {
        return new AppointmentDto(
                appointment.getId(),
                appointment.getPatient().getId(),
                appointment.getPatient().getFullName(),
                appointment.getDoctor().getId(),
                appointment.getDoctor().getFullName(),
                appointment.getDoctor().getSpecialization(),
                appointment.getAppointmentDate(),
                appointment.getAppointmentTime(),
                appointment.getStatus(),
                appointment.getNotes(),
                appointment.getCreatedAt()
        );
    }
}
