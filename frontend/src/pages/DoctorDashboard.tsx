import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import api from '../api/client';
import { Appointment } from '../types';

export const DoctorDashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [todayAppointmentsCount, setTodayAppointmentsCount] = useState<number>(0);
  const [totalPatientsCount, setTotalPatientsCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const fetchDoctorData = async () => {
    setIsLoading(true);
    setErrorMessage('');
    try {
      const [apptsRes, summaryRes] = await Promise.all([
        api.get<Appointment[]>('/doctor/appointments'),
        api.get<{ metrics: { todayAppointments: number; totalPatients: number } }>('/doctor/summary'),
      ]);

      setAppointments(apptsRes.data);
      setTodayAppointmentsCount(summaryRes.data.metrics.todayAppointments ?? 0);
      setTotalPatientsCount(summaryRes.data.metrics.totalPatients ?? 0);
    } catch (err: any) {
      console.error('Failed to load doctor dashboard', err);
      setErrorMessage('Could not load your schedule.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctorData();
  }, []);

  const formatTimeOnly = (timeStr: string) => {
    try {
      const dummyDate = new Date(`2000-01-01T${timeStr}`);
      return dummyDate.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
    } catch {
      return timeStr;
    }
  };

  const formatDayLabel = (dateStr: string) => {
    try {
      const d = new Date(`${dateStr}T00:00:00`);
      return d.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const groupedByDate: Record<string, Appointment[]> = {};
  [...appointments]
    .sort((a, b) =>
      `${a.appointmentDate}T${a.appointmentTime}`.localeCompare(
        `${b.appointmentDate}T${b.appointmentTime}`
      )
    )
    .forEach((appt) => {
      if (!groupedByDate[appt.appointmentDate]) {
        groupedByDate[appt.appointmentDate] = [];
      }
      groupedByDate[appt.appointmentDate].push(appt);
    });

  return (
    <div className="app-shell">
      <Navbar />

      <div className="doctor-layout">
        <aside className="doctor-side">
          <h6>Clinic schedule</h6>
          <a href="#assigned-appointments" className="active">
            My consultations
          </a>
          <div className="mt-4 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.12)' }}>
            <div className="small mb-2" style={{ color: '#9eb4c7' }}>Today</div>
            <div className="fs-4 fw-semibold text-white">{todayAppointmentsCount}</div>
            <div className="small mt-3" style={{ color: '#9eb4c7' }}>Patients seen (all time)</div>
            <div className="fs-5 text-white">{totalPatientsCount}</div>
          </div>
        </aside>

        <main className="doctor-main" id="assigned-appointments">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
            <div>
              <h1 className="page-title h3 mb-1">Schedule</h1>
              <p className="text-muted small mb-0">Patients assigned to you, by day.</p>
            </div>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={fetchDoctorData}
              disabled={isLoading}
            >
              Refresh
            </button>
          </div>

          {errorMessage && (
            <div className="alert alert-danger py-2 small" role="alert">
              {errorMessage}
            </div>
          )}

          {isLoading ? (
            <div className="surface-panel empty-state">Loading schedule…</div>
          ) : appointments.length === 0 ? (
            <div className="surface-panel empty-state">No consultations on your list yet.</div>
          ) : (
            Object.keys(groupedByDate).map((date) => (
              <div className="schedule-block" key={date}>
                <div className="schedule-day">{formatDayLabel(date)}</div>
                {groupedByDate[date].map((appt) => (
                  <div className="schedule-item" key={appt.id}>
                    <div className="schedule-time">{formatTimeOnly(appt.appointmentTime)}</div>
                    <div>
                      <div className="fw-semibold">{appt.patientName}</div>
                      <div className="text-muted small">{appt.notes || 'No notes'}</div>
                    </div>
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
                ))}
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  );
};
