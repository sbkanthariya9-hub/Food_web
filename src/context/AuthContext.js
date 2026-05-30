import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Check if user is logged in on app start
  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (token && userData) {
      if (authAPI.defaults && authAPI.defaults.headers && authAPI.defaults.headers.common) {
        authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      setError('');
      const response = await authAPI.login({ email, password });
      const { token, user } = response.data;

      // Store token and user data
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      if (authAPI.defaults && authAPI.defaults.headers && authAPI.defaults.headers.common) {
        authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
      setUser(user);

      return { success: true };
    } catch (error) {
      const message = (error && error.response && error.response.data && error.response.data.message) ? error.response.data.message : 'Login failed';
      setError(message);
      return { success: false, message };
    }
  };

  // Register function
  const register = async (name, email, password, phone) => {
    try {
      setError('');
      const response = await authAPI.post('/register', { name, email, password, phone });
      const { token, user } = response.data;

      // Store token and user data
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      if (authAPI.defaults && authAPI.defaults.headers && authAPI.defaults.headers.common) {
        authAPI.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
      setUser(user);

      return { success: true };
    } catch (error) {
      const message = (error && error.response && error.response.data && error.response.data.message) ? error.response.data.message : 'Registration failed';
      setError(message);
      return { success: false, message };
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    if (authAPI.defaults && authAPI.defaults.headers && authAPI.defaults.headers.common) {
      delete authAPI.defaults.headers.common['Authorization'];
    }
    setUser(null);
  };

  // Update profile function
  const updateProfile = async (profileData) => {
    try {
      const response = await authAPI.put('/profile', profileData);
      const updatedUser = { ...user, ...response.data.user };
      
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setUser(updatedUser);

      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Profile update failed';
      return { success: false, message };
    }
  };

  // Clear error function
  const clearError = () => setError('');

  const value = {
    user,
    loading,
    error,
    login,
    register,
    logout,
    updateProfile,
    clearError,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};