import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const AccessDeniedPage: React.FC = () => {
  const { user, getDashboardPath } = useAuth();
  const navigate = useNavigate();

  const handleGoHome = () => {
    if (user) {
      navigate(getDashboardPath(user.role), { replace: true });
    } else {
      navigate('/login', { replace: true });
    }
  };

  return (
    <div className="denied-page">
      <header className="login-topbar d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-hospital"></i>
          <span className="fw-semibold">Community Health Center</span>
        </div>
      </header>

      <div className="denied-body">
        <div className="denied-code">403</div>
        <h1 className="page-title h4 mb-2">You can’t open this page</h1>
        <p className="text-muted mb-4" style={{ maxWidth: '36ch' }}>
          Your account doesn’t have access to this section. If you think that’s
          wrong, sign in with a different role or go back to your own dashboard.
        </p>

        <div className="d-flex flex-wrap gap-2">
          <button onClick={handleGoHome} className="btn btn-primary">
            Back to my dashboard
          </button>
          <button
            onClick={() => navigate('/login', { replace: true })}
            className="btn btn-outline-secondary"
          >
            Sign in again
          </button>
        </div>
      </div>
    </div>
  );
};
