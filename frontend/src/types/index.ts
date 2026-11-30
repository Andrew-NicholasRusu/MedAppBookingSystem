export type RoleType = 'ROLE_PATIENT' | 'ROLE_DOCTOR' | 'ROLE_ADMIN';

export interface User {
  id: number;
  username: string;
  email: string;
  role: RoleType;
  fullName: string;
  profileId?: number | null;
  token?: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  userId: number;
  username: string;
  email: string;
  role: RoleType;
  fullName: string;
  profileId?: number | null;
}

export interface Doctor {
  id: number;
  firstName: string;
  lastName: string;
  fullName: string;
  specialization: string;
  phone?: string;
}

export interface Appointment {
  id: number;
  patientId: number;
  patientName: string;
  doctorId: number;
  doctorName: string;
  doctorSpecialization: string;
  appointmentDate: string; // yyyy-MM-dd
  appointmentTime: string; // HH:mm:ss
  status: 'Scheduled' | 'Cancelled' | 'Completed';
  notes?: string;
  createdAt?: string;
}

export interface BookAppointmentRequest {
  doctorId: number;
  appointmentDate: string;
  appointmentTime: string;
  notes?: string;
}

export interface DashboardSummary {
  metrics: Record<string, number>;
}
