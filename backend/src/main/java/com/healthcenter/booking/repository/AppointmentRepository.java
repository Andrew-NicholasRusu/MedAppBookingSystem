package com.healthcenter.booking.repository;

import com.healthcenter.booking.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    // Patient queries
    List<Appointment> findByPatientIdOrderByAppointmentDateAscAppointmentTimeAsc(Long patientId);
    List<Appointment> findByPatientUserUsernameOrderByAppointmentDateAscAppointmentTimeAsc(String username);
    long countByPatientId(Long patientId);

    // Doctor queries
    List<Appointment> findByDoctorIdOrderByAppointmentDateAscAppointmentTimeAsc(Long doctorId);
    List<Appointment> findByDoctorUserUsernameOrderByAppointmentDateAscAppointmentTimeAsc(String username);
    long countByDoctorIdAndAppointmentDate(Long doctorId, LocalDate appointmentDate);

    @Query("SELECT COUNT(DISTINCT a.patient.id) FROM Appointment a WHERE a.doctor.id = :doctorId")
    long countDistinctPatientsByDoctorId(@Param("doctorId") Long doctorId);

    // Admin queries
    List<Appointment> findAllByOrderByAppointmentDateDescAppointmentTimeAsc();
}
