-- =============================================================================
-- Medical Appointment Booking System - Seed Data DML
-- Predefined accounts for PATIENT, DOCTOR, and ADMIN roles.
-- Standard demo password for all accounts: "Password123"
-- BCrypt Hash: $2a$10$7EqJtq98hPqEX7fNZaFWoOhiM5jQzF2fD.J3i7i39cR2xYtE9.0eO
-- =============================================================================

USE medical_booking_db;

-- -----------------------------------------------------------------------------
-- 1. Insert Roles
-- -----------------------------------------------------------------------------
INSERT INTO roles (id, name) VALUES 
(1, 'ROLE_PATIENT'),
(2, 'ROLE_DOCTOR'),
(3, 'ROLE_ADMIN')
ON DUPLICATE KEY UPDATE name=VALUES(name);

-- -----------------------------------------------------------------------------
-- 2. Insert Predefined Users
-- Passwords below are BCrypt hashes of 'Password123'
-- -----------------------------------------------------------------------------
INSERT INTO users (id, username, password, email, enabled) VALUES
(1, 'patient_john', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhiM5jQzF2fD.J3i7i39cR2xYtE9.0eO', 'john.patient@example.com', TRUE),
(2, 'patient_emily', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhiM5jQzF2fD.J3i7i39cR2xYtE9.0eO', 'emily.carter@example.com', TRUE),
(3, 'dr_miller', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhiM5jQzF2fD.J3i7i39cR2xYtE9.0eO', 'sarah.miller@healthcenter.org', TRUE),
(4, 'dr_chen', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhiM5jQzF2fD.J3i7i39cR2xYtE9.0eO', 'david.chen@healthcenter.org', TRUE),
(5, 'dr_adams', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhiM5jQzF2fD.J3i7i39cR2xYtE9.0eO', 'robert.adams@healthcenter.org', TRUE),
(6, 'admin', '$2a$10$7EqJtq98hPqEX7fNZaFWoOhiM5jQzF2fD.J3i7i39cR2xYtE9.0eO', 'admin@healthcenter.org', TRUE)
ON DUPLICATE KEY UPDATE username=VALUES(username);

-- -----------------------------------------------------------------------------
-- 3. Map Users to Roles
-- -----------------------------------------------------------------------------
INSERT INTO user_roles (user_id, role_id) VALUES
(1, 1), -- patient_john  -> ROLE_PATIENT
(2, 1), -- patient_emily -> ROLE_PATIENT
(3, 2), -- dr_miller     -> ROLE_DOCTOR
(4, 2), -- dr_chen       -> ROLE_DOCTOR
(5, 2), -- dr_adams      -> ROLE_DOCTOR
(6, 3)  -- admin         -> ROLE_ADMIN
ON DUPLICATE KEY UPDATE role_id=VALUES(role_id);

-- -----------------------------------------------------------------------------
-- 4. Insert Patient Profiles
-- -----------------------------------------------------------------------------
INSERT INTO patients (id, user_id, first_name, last_name, phone, date_of_birth) VALUES
(1, 1, 'John', 'Patient', '555-0101', '1988-04-12'),
(2, 2, 'Emily', 'Carter', '555-0102', '1992-09-23')
ON DUPLICATE KEY UPDATE first_name=VALUES(first_name);

-- -----------------------------------------------------------------------------
-- 5. Insert Doctor Profiles
-- -----------------------------------------------------------------------------
INSERT INTO doctors (id, user_id, first_name, last_name, specialization, phone) VALUES
(1, 3, 'Sarah', 'Miller', 'Family Medicine', '555-0201'),
(2, 4, 'David', 'Chen', 'Cardiology', '555-0202'),
(3, 5, 'Robert', 'Adams', 'Pediatrics', '555-0203')
ON DUPLICATE KEY UPDATE first_name=VALUES(first_name);

-- -----------------------------------------------------------------------------
-- 6. Insert Initial Appointments (matching Figure 1 Mockup)
-- -----------------------------------------------------------------------------
INSERT INTO appointments (id, patient_id, doctor_id, appointment_date, appointment_time, status, notes) VALUES
(1, 1, 1, '2026-11-18', '09:00:00', 'Scheduled', 'Routine annual check-up'),
(2, 2, 1, '2026-11-18', '10:00:00', 'Scheduled', 'Follow-up on blood pressure'),
(3, 1, 2, '2026-11-25', '14:00:00', 'Scheduled', 'Cardiology consult'),
(4, 2, 2, '2026-11-19', '14:00:00', 'Scheduled', 'Consultation')
ON DUPLICATE KEY UPDATE status=VALUES(status);
