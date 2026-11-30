import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/client';
import { User, AuthResponse, RoleType } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<User>;
  logout: () => void;
  getDashboardPath: (role?: RoleType) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if token and user exist in localStorage on initial mount
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');

    if (savedToken && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser) as User;
        setUser(parsedUser);
      } catch (err) {
        console.error('Failed to parse cached user', err);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    setIsLoading(false);
  }, []);

  const getDashboardPath = (role?: RoleType): string => {
    const r = role || user?.role;
    switch (r) {
      case 'ROLE_PATIENT':
        return '/patient/dashboard';
      case 'ROLE_DOCTOR':
        return '/doctor/dashboard';
      case 'ROLE_ADMIN':
        return '/admin/dashboard';
      default:
        return '/login';
    }
  };

  const login = async (username: string, password: string): Promise<User> => {
    const response = await api.post<AuthResponse>('/auth/login', { username, password });
    const data = response.data;

    const loggedInUser: User = {
      id: data.userId,
      username: data.username,
      email: data.email,
      role: data.role,
      fullName: data.fullName,
      profileId: data.profileId,
      token: data.token,
    };

    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);

    return loggedInUser;
  };

  const logout = () => {
    // Notify server (optional in stateless JWT, but good practice)
    api.post('/auth/logout').catch(() => {});
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/login';
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
        getDashboardPath,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
