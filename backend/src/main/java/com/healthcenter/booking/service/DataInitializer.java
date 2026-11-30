package com.healthcenter.booking.service;

import com.healthcenter.booking.entity.*;
import com.healthcenter.booking.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;
    private final AppointmentRepository appointmentRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(RoleRepository roleRepository,
                           UserRepository userRepository,
                           PatientRepository patientRepository,
                           DoctorRepository doctorRepository,
                           AppointmentRepository appointmentRepository,
                           PasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
        this.appointmentRepository = appointmentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        if (roleRepository.count() > 0 && userRepository.count() > 0) {
            logger.info("Database already seeded. Skipping initial data generation.");
            return;
        }

        logger.info("Seeding initial roles, users, doctors, and patients...");

        // 1. Initialize Roles
        Role rolePatient = roleRepository.save(new Role("ROLE_PATIENT"));
        Role roleDoctor = roleRepository.save(new Role("ROLE_DOCTOR"));
        Role roleAdmin = roleRepository.save(new Role("ROLE_ADMIN"));

        String defaultHashedPassword = passwordEncoder.encode("Password123");

        // 2. Predefined Patients
        User userPatient1 = new User("patient_john", defaultHashedPassword, "john.patient@example.com");
        userPatient1.setRoles(Set.of(rolePatient));
        userRepository.save(userPatient1);
        Patient patient1 = patientRepository.save(new Patient(userPatient1, "John", "Patient", "555-0101", LocalDate.of(1988, 4, 12)));

        User userPatient2 = new User("patient_emily", defaultHashedPassword, "emily.carter@example.com");
        userPatient2.setRoles(Set.of(rolePatient));
        userRepository.save(userPatient2);
        Patient patient2 = patientRepository.save(new Patient(userPatient2, "Emily", "Carter", "555-0102", LocalDate.of(1992, 9, 23)));

        // 3. Predefined Doctors
        User userDoctor1 = new User("dr_miller", defaultHashedPassword, "sarah.miller@healthcenter.org");
        userDoctor1.setRoles(Set.of(roleDoctor));
        userRepository.save(userDoctor1);
        Doctor doctor1 = doctorRepository.save(new Doctor(userDoctor1, "Sarah", "Miller", "Family Medicine", "555-0201"));

        User userDoctor2 = new User("dr_chen", defaultHashedPassword, "david.chen@healthcenter.org");
        userDoctor2.setRoles(Set.of(roleDoctor));
        userRepository.save(userDoctor2);
        Doctor doctor2 = doctorRepository.save(new Doctor(userDoctor2, "David", "Chen", "Cardiology", "555-0202"));

        User userDoctor3 = new User("dr_adams", defaultHashedPassword, "robert.adams@healthcenter.org");
        userDoctor3.setRoles(Set.of(roleDoctor));
        userRepository.save(userDoctor3);
        Doctor doctor3 = doctorRepository.save(new Doctor(userDoctor3, "Robert", "Adams", "Pediatrics", "555-0203"));

        // 4. Predefined Admin
        User userAdmin = new User("admin", defaultHashedPassword, "admin@healthcenter.org");
        userAdmin.setRoles(Set.of(roleAdmin));
        userRepository.save(userAdmin);

        // 5. Initial Sample Appointments
        appointmentRepository.save(new Appointment(patient1, doctor1, LocalDate.now().plusDays(1), LocalTime.of(9, 0), "Scheduled", "Routine annual check-up"));
        appointmentRepository.save(new Appointment(patient2, doctor1, LocalDate.now().plusDays(1), LocalTime.of(10, 0), "Scheduled", "Blood pressure follow-up"));
        appointmentRepository.save(new Appointment(patient1, doctor2, LocalDate.now().plusDays(7), LocalTime.of(14, 0), "Scheduled", "Cardiology consultation"));
        appointmentRepository.save(new Appointment(patient2, doctor2, LocalDate.now().plusDays(2), LocalTime.of(14, 0), "Scheduled", "Heart rhythm review"));

        logger.info("Initial seed completed successfully.");
    }
}
