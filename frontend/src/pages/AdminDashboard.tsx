import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import api from '../api/client';
import { Appointment } from '../types';

export const AdminDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [totalAppointments, setTotalAppointments] = useState<number>(0);
  const [totalPatients, setTotalPatients] = useState<number>(0);
  const [totalDoctors, setTotalDoctors] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const fetchAdminData = async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const [apptsRes, summaryRes] = await Promise.all([
        api.get<Appointment[]>('/admin/appointments'),
        api.get<{ metrics: { totalAppointments: number; patients: number; doctors: number } }>('/admin/summary'),
      ]);

      setAppointments(apptsRes.data);
      setTotalAppointments(summaryRes.data.metrics.totalAppointments ?? apptsRes.data.length);
      setTotalPatients(summaryRes.data.metrics.patients ?? 0);
      setTotalDoctors(summaryRes.data.metrics.doctors ?? 0);
    } catch (err: any) {
      console.error('Failed to load admin dashboard', err);
      setErrorMessage('Could not load appointments.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const formatDateTime = (dateStr: string, timeStr: string) => {
    try {
      const dateObj = new Date(`${dateStr}T${timeStr}`);
      return (
        dateObj.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }) +
        ' ' +
        dateObj.toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true,
        })
      );
    } catch {
      return `${dateStr} ${timeStr}`;
    }
  };

  return (
    <div className="app-shell">
      <Navbar />

      <div className="admin-page">
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-2 mb-3">
          <div>
            <h1 className="page-title h3 mb-1">Clinic overview</h1>
            <p className="text-muted small mb-0">All bookings across patients and doctors.</p>
          </div>
          <button
            className="btn btn-sm btn-outline-secondary"
            onClick={fetchAdminData}
            disabled={isLoading}
          >
            Refresh data
          </button>
        </div>

        {errorMessage && (
          <div className="alert alert-danger py-2 small" role="alert">
            {errorMessage}
          </div>
        )}

        <div className="admin-summary">
          <div>
            <span className="label">Appointments</span>
            <span className="value">{totalAppointments}</span>
          </div>
          <div>
            <span className="label">Patients</span>
            <span className="value">{totalPatients}</span>
          </div>
          <div>
            <span className="label">Doctors</span>
            <span className="value">{totalDoctors}</span>
          </div>
        </div>

        <div id="all-appointments" className="admin-table-wrap">
          <div className="d-flex justify-content-between align-items-center px-3 py-2 border-bottom">
            <span className="fw-semibold small text-uppercase" style={{ letterSpacing: '0.04em', color: '#5a6a7a' }}>
              Appointment log
            </span>
            <span className="text-muted small">
              Patients / Doctors management not wired yet
            </span>
          </div>

          {isLoading ? (
            <div className="empty-state">Loading…</div>
          ) : appointments.length === 0 ? (
            <div className="empty-state">No appointments in the system.</div>
          ) : (
            <div className="table-responsive">
              <table className="table table-sm align-middle mb-0">
                <thead>
                  <tr>
                    <th className="ps-3">When</th>
                    <th>Patient</th>
                    <th>Doctor</th>
                    <th>Dept</th>
                    <th className="pe-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((appt) => (
                    <tr key={appt.id}>
                      <td className="ps-3 text-nowrap">
                        {formatDateTime(appt.appointmentDate, appt.appointmentTime)}
                      </td>
                      <td>{appt.patientName}</td>
                      <td>{appt.doctorName}</td>
                      <td className="text-muted">{appt.doctorSpecialization}</td>
                      <td className="pe-3">
                        <span
                          className={`badge ${
                            appt.status === 'Scheduled'
                              ? 'bg-success'
                              : appt.status === 'Cancelled'
                              ? 'bg-danger'
                              : 'bg-secondary'
                          }`}
                        >
                          {appt.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
