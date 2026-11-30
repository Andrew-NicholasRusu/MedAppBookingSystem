import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { Doctor } from '../types';

interface BookAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const BookAppointmentModal: React.FC<BookAppointmentModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [doctorId, setDoctorId] = useState<number | ''>('');
  const [appointmentDate, setAppointmentDate] = useState<string>('');
  const [appointmentTime, setAppointmentTime] = useState<string>('09:00:00');
  const [notes, setNotes] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setError('');
      // Set default date to tomorrow
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setAppointmentDate(tomorrow.toISOString().split('T')[0]);

      // Fetch active doctors list
      api.get<Doctor[]>('/public/doctors')
        .then((res) => {
          setDoctors(res.data);
          if (res.data.length > 0) {
            setDoctorId(res.data[0].id);
          }
        })
        .catch((err) => {
          console.error('Error fetching doctors', err);
          setError('Failed to load doctors list.');
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorId || !appointmentDate || !appointmentTime) {
      setError('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      await api.post('/patient/appointments', {
        doctorId: Number(doctorId),
        appointmentDate,
        appointmentTime,
        notes,
      });

      onSuccess();
      onClose();
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to book appointment. Please try again.';
      setError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex={-1}
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content shadow border-0">
          <div className="modal-header border-bottom">
            <h5 className="modal-title d-flex align-items-center text-primary">
              <i className="bi bi-calendar-plus me-2"></i> Book a New Appointment
            </h5>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body p-4">
              {error && <div className="alert alert-danger py-2 small">{error}</div>}

              {/* Select Doctor */}
              <div className="mb-3">
                <label className="form-label fw-semibold small">Select Doctor *</label>
                <select
                  className="form-select"
                  value={doctorId}
                  onChange={(e) => setDoctorId(Number(e.target.value))}
                  required
                >
                  <option value="" disabled>-- Choose a Doctor --</option>
                  {doctors.map((doc) => (
                    <option key={doc.id} value={doc.id}>
                      {doc.fullName} — {doc.specialization}
                    </option>
                  ))}
                </select>
              </div>

              {/* Appointment Date */}
              <div className="mb-3">
                <label className="form-label fw-semibold small">Appointment Date *</label>
                <input
                  type="date"
                  className="form-control"
                  value={appointmentDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  required
                />
              </div>

              {/* Appointment Time */}
              <div className="mb-3">
                <label className="form-label fw-semibold small">Appointment Time *</label>
                <select
                  className="form-select"
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                  required
                >
                  <option value="09:00:00">09:00 AM</option>
                  <option value="09:30:00">09:30 AM</option>
                  <option value="10:00:00">10:00 AM</option>
                  <option value="10:30:00">10:30 AM</option>
                  <option value="11:00:00">11:00 AM</option>
                  <option value="11:30:00">11:30 AM</option>
                  <option value="14:00:00">02:00 PM</option>
                  <option value="14:30:00">02:30 PM</option>
                  <option value="15:00:00">03:00 PM</option>
                  <option value="15:30:00">03:30 PM</option>
                  <option value="16:00:00">04:00 PM</option>
                </select>
              </div>

              {/* Notes */}
              <div className="mb-3">
                <label className="form-label fw-semibold small">Reason / Notes (Optional)</label>
                <textarea
                  className="form-control"
                  rows={2}
                  value={notes}
                  placeholder="e.g. Annual health check, persistent cough"
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-footer bg-light">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary px-4"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-1"></span> Booking...
                  </>
                ) : (
                  'Book Appointment'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
