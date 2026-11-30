package com.healthcenter.booking.controller;

import com.healthcenter.booking.dto.AuthResponse;
import com.healthcenter.booking.dto.LoginRequest;
import com.healthcenter.booking.entity.Doctor;
import com.healthcenter.booking.entity.Patient;
import com.healthcenter.booking.repository.DoctorRepository;
import com.healthcenter.booking.repository.PatientRepository;
import com.healthcenter.booking.security.CustomUserDetails;
import com.healthcenter.booking.security.JwtUtils;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final JwtUtils jwtUtils;
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    public AuthController(AuthenticationManager authenticationManager,
                          JwtUtils jwtUtils,
                          PatientRepository patientRepository,
                          DoctorRepository doctorRepository) {
        this.authenticationManager = authenticationManager;
        this.jwtUtils = jwtUtils;
        this.patientRepository = patientRepository;
        this.doctorRepository = doctorRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);

        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        String role = userDetails.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .findFirst()
                .orElse("ROLE_PATIENT");

        String fullName = userDetails.getUsername();
        Long profileId = null;

        if ("ROLE_PATIENT".equals(role)) {
            Optional<Patient> p = patientRepository.findByUserId(userDetails.getId());
            if (p.isPresent()) {
                fullName = p.get().getFullName();
                profileId = p.get().getId();
            }
        } else if ("ROLE_DOCTOR".equals(role)) {
            Optional<Doctor> d = doctorRepository.findByUserId(userDetails.getId());
            if (d.isPresent()) {
                fullName = d.get().getFullName();
                profileId = d.get().getId();
            }
        } else if ("ROLE_ADMIN".equals(role)) {
            fullName = "System Administrator";
        }

        AuthResponse response = new AuthResponse(
                jwt,
                userDetails.getId(),
                userDetails.getUsername(),
                userDetails.getEmail(),
                role,
                fullName,
                profileId
        );

        return ResponseEntity.ok(response);
    }

    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logoutUser() {
        SecurityContextHolder.clearContext();
        return ResponseEntity.ok(Map.of("message", "You have been logged out successfully"));
    }

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>> getCurrentUser(Authentication authentication) {
        if (authentication == null || !authentication.isAuthenticated()) {
            return ResponseEntity.status(401).body(Map.of("error", "Not authenticated"));
        }
        CustomUserDetails userDetails = (CustomUserDetails) authentication.getPrincipal();
        return ResponseEntity.ok(Map.of(
                "userId", userDetails.getId(),
                "username", userDetails.getUsername(),
                "authorities", userDetails.getAuthorities()
        ));
    }
}
