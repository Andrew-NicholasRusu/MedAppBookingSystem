package com.healthcenter.booking.dto;

public class DoctorDto {

    private Long id;
    private String firstName;
    private String lastName;
    private String fullName;
    private String specialization;
    private String phone;

    public DoctorDto() {
    }

    public DoctorDto(Long id, String firstName, String lastName, String specialization, String phone) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.fullName = "Dr. " + firstName + " " + lastName;
        this.specialization = specialization;
        this.phone = phone;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getFullName() {
        return fullName;
    }

    public void setFullName(String fullName) {
        this.fullName = fullName;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }
}
