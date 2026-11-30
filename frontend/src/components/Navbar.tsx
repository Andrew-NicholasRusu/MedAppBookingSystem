import React from 'react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuth();

  const getRoleDisplayName = (role?: string) => {
    switch (role) {
      case 'ROLE_PATIENT':
        return 'Patient';
      case 'ROLE_DOCTOR':
        return 'Doctor';
      case 'ROLE_ADMIN':
        return 'Admin';
      default:
        return 'User';
    }
  };

  return (
    <nav
      className="navbar navbar-dark px-3 px-md-4 py-2"
      style={{ backgroundColor: '#10375C', borderBottom: '1px solid #0a2740' }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <div className="navbar-brand d-flex align-items-center m-0 gap-2">
          <i className="bi bi-hospital"></i>
          <span className="fw-semibold" style={{ fontSize: '0.95rem' }}>
            Community Health Center
          </span>
        </div>

        {user && (
          <div className="d-flex align-items-center gap-3">
            <span className="text-white-50 small d-none d-sm-inline">
              {user.fullName}
              <span className="ms-2 text-white" style={{ opacity: 0.85 }}>
                · {getRoleDisplayName(user.role)}
              </span>
            </span>

            <button onClick={logout} className="btn btn-outline-light btn-sm" title="Sign out">
              Sign out
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};
