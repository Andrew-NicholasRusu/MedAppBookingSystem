import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login, getDashboardPath } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setErrorMessage('Username and password are required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      const user = await login(username, password);
      navigate(getDashboardPath(user.role), { replace: true });
    } catch (err: any) {
      if (err.response?.status === 401) {
        setErrorMessage('Wrong username or password.');
      } else {
        setErrorMessage('Login service is unavailable right now.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillCredentials = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setErrorMessage('');
  };

  return (
    <div className="login-page">
      <header className="login-topbar d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-2">
          <i className="bi bi-hospital"></i>
          <span className="fw-semibold">Community Health Center</span>
        </div>
        <span className="small opacity-75">Appointment booking</span>
      </header>

      <div className="login-form-wrap">
        <h1 className="page-title h3 mb-1">Sign in</h1>
        <p className="text-muted small mb-3">
          Use your clinic account to open your schedule.
        </p>

        <form onSubmit={handleLogin}>
          {errorMessage && (
            <div className="alert alert-danger py-2 small mb-3" role="alert">
              {errorMessage}
            </div>
          )}

          <div className="mb-3">
            <label className="form-label small fw-semibold mb-1">Username</label>
            <input
              type="text"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
              required
              autoComplete="username"
            />
          </div>

          <div className="mb-3">
            <label className="form-label small fw-semibold mb-1">Password</label>
            <div className="input-group">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>

          <div className="demo-accounts">
            <div className="mb-2">Demo logins (password <code>Password123</code>)</div>
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={() => fillCredentials('patient_john', 'Password123')}
              >
                patient_john
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={() => fillCredentials('dr_miller', 'Password123')}
              >
                dr_miller
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={() => fillCredentials('admin', 'Password123')}
              >
                admin
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
