CREATE DATABASE MedAppBookingSystem;
USE MedAppBookingSystem;

CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(60) NOT NULL,
    enabled BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE authorities (
    username VARCHAR(50) NOT NULL,
    authority VARCHAR(20) NOT NULL,
    FOREIGN KEY (username) REFERENCES users(username),
    UNIQUE (username, authority)
);

CREATE TABLE patients (
    patient_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    patient_fname VARCHAR(40) NOT NULL,
    patient_phone VARCHAR(20) NOT NULL,
    patient_dob DATE NOT NULL,
    CHECK (patient_dob > '1900-01-01'),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE doctors (
    doctor_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL UNIQUE,
    doctor_fname VARCHAR(40) NOT NULL,
    specialty VARCHAR(100),
    FOREIGN KEY (user_id) REFERENCES users(user_id)
);

CREATE TABLE appointments (
    app_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    doctor_id INT NOT NULL,
    app_datetime DATETIME NOT NULL,
    app_status VARCHAR(20) NOT NULL DEFAULT 'SCHEDULED',
    FOREIGN KEY (patient_id) REFERENCES patients(patient_id),
    FOREIGN KEY (doctor_id) REFERENCES doctors(doctor_id)
);

USE MedAppBookingSystem;

INSERT INTO users (username, password, enabled) VALUES
('admin',        '$2a$10$AFX3xqJsoVI9c3G0umCsn.D46l1jdRRobuf.GxWEgeiv5Nbmj9OEe', TRUE),
('dr.miller',    '$2a$10$AFX3xqJsoVI9c3G0umCsn.D46l1jdRRobuf.GxWEgeiv5Nbmj9OEe', TRUE),
('john.patient', '$2a$10$AFX3xqJsoVI9c3G0umCsn.D46l1jdRRobuf.GxWEgeiv5Nbmj9OEe', TRUE);

INSERT INTO authorities (username, authority) VALUES
('admin',        'ROLE_ADMIN'),
('dr.miller',    'ROLE_DOCTOR'),
('john.patient', 'ROLE_PATIENT');

INSERT INTO doctors (user_id, doctor_fname, specialty) VALUES
(2, 'Dr. Sarah Miller', 'Family Medicine');

INSERT INTO patients (user_id, patient_fname, patient_phone, patient_dob) VALUES
(3, 'John Patient', '514-555-0101', '1990-04-12');

INSERT INTO appointments (patient_id, doctor_id, app_datetime, app_status) VALUES
(1, 1, '2026-11-25 09:00:00', 'SCHEDULED');