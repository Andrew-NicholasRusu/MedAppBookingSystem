package com.healthcenter.booking;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class MedicalBookingApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Test
    void contextLoads() {
        assertTrue(passwordEncoder.matches("Password123", passwordEncoder.encode("Password123")));
    }

    @Test
    void unauthenticatedAccessToAdmin_shouldReturnUnauthorized() throws Exception {
        mockMvc.perform(get("/api/admin/appointments"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @WithMockUser(username = "patient_john", roles = {"PATIENT"})
    void patientAccessToAdmin_shouldReturnForbidden() throws Exception {
        mockMvc.perform(get("/api/admin/appointments"))
                .andExpect(status().isForbidden());
    }

    @Test
    @WithMockUser(username = "dr_miller", roles = {"DOCTOR"})
    void doctorAccessToDoctorAppointments_shouldReturnOk() throws Exception {
        mockMvc.perform(get("/api/doctor/appointments"))
                .andExpect(status().isOk());
    }
}
