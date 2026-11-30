import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { BookAppointmentModal } from '../components/BookAppointmentModal';
import api from '../api/client';
import { Appointment } from '../types';

export const PatientDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [myAppointmentsCount, setMyAppointmentsCount] = useState<number>(0);
  const [doctorsCount, setDoctorsCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [actionMessage, setActionMessage] = useState<{ type: 'success' | 'danger'; text: string } | null>(null);

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const [apptsRes, summaryRes] = await Promise.all([
        api.get<Appointment[]>('/patient/appointments'),
        api.get<{ metrics: { myAppointments: number; doctors: number } }>('/patient/summary'),
      ]);

      setAppointments(apptsRes.data);
      setMyAppointmentsCount(summaryRes.data.metrics.myAppointments ?? apptsRes.data.length);
      setDoctorsCount(summaryRes.data.metrics.doctors ?? 0);
    } catch (err) {
      console.error('Error fetching patient data', err);
      setActionMessage({ type: 'danger', text: 'Could not load your appointments.' });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleCancelAppointment = async (id: number) => {
    if (!window.confirm('Cancel this appointment?')) {
      return;
    }

    try {
      await api.put(`/patient/appointments/${id}/cancel`);
      setActionMessage({ type: 'success', text: 'Appointment cancelled.' });
      fetchDashboardData();
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Could not cancel appointment.';
      setActionMessage({ type: 'danger', text: msg });
    }
  };

  const formatDateTime = (dateStr: string, timeStr: string) => {
    try {
      const dateObj = new Date(`${dateStr}T${timeStr}`);
      return (
        dateObj.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }) +
        ' · ' +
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
    <div className="app-shell d-flex flex-column">
      <Navbar />

      <div className="container py-4 flex-grow-1" style={{ maxWidth: '960px' }}>
        <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-2">
          <div>
            <h1 className="page-title h3 mb-1">My visits</h1>
            <p className="text-muted small mb-0">Book a visit or cancel one you no longer need.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            Book appointment
          </button>
        </div>

        <div className="patient-toolbar">
          <button className="toolbar-link active" type="button">
            Appointments
          </button>
          <button className="toolbar-link" type="button" onClick={() => setIsModalOpen(true)}>
            Book new
          </button>
          <div className="ms-auto d-flex flex-wrap gap-2">
            <span className="inline-stat">
              Visits <strong>{myAppointmentsCount}</strong>
            </span>
            <span className="inline-stat">
              Doctors available <strong>{doctorsCount}</strong>
            </span>
          </div>
        </div>

        {actionMessage && (
          <div
            className={`alert alert-${actionMessage.type} alert-dismissible fade show py-2 small`}
            role="alert"
          >
            {actionMessage.text}
            <button
              type="button"
              className="btn-close"
              onClick={() => setActionMessage(null)}
            ></button>
          </div>
        )}

        <div id="appointments-section" className="appt-list">
          <div className="appt-list-header">
            <span className="fw-semibold">Upcoming</span>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={fetchDashboardData}
              disabled={isLoading}
            >
              Refresh
            </button>
          </div>

          {isLoading ? (
            <div className="empty-state">
              <div className="spinner-border spinner-border-sm text-secondary me-2" role="status"></div>
              Loading…
            </div>
          ) : appointments.length === 0 ? (
            <div className="empty-state">
              No appointments yet.{' '}
              <button className="btn btn-link btn-sm p-0 align-baseline" onClick={() => setIsModalOpen(true)}>
                Book one
              </button>
            </div>
          ) : (
            appointments.map((appt) => (
              <div className="appt-row" key={appt.id}>
                <div className="fw-medium">{formatDateTime(appt.appointmentDate, appt.appointmentTime)}</div>
                <div>
                  <div className="fw-semibold">{appt.doctorName}</div>
                  <div className="text-muted small">{appt.doctorSpecialization}</div>
                </div>
                <div>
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
                </div>
                <div></div>
                <div className="text-end">
                  {appt.status === 'Scheduled' ? (
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleCancelAppointment(appt.id)}
                    >
                      Cancel
                    </button>
                  ) : (
                    <span className="text-muted small">—</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <BookAppointmentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          setActionMessage({ type: 'success', text: 'Appointment booked.' });
          fetchDashboardData();
        }}
      />
    </div>
  );
};
