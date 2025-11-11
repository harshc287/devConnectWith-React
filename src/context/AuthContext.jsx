// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import  useLocalStorage  from '../hooks/useLocalStorage';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('devconnect-user', null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check for stored user session on app start
    const storedUser = localStorage.getItem('devconnect-user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('devconnect-user');
      }
    }
  }, [setUser]);

  const login = async (email, password) => {
    setLoading(true);
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const userData = {
          id: 1,
          name: 'John Doe',
          email: email,
          avatar: 'https://i.pravatar.cc/150?img=1',
          bio: 'Full Stack Developer | React Enthusiast',
          location: 'San Francisco, CA',
          website: 'johndoe.dev',
          joinDate: '2023-01-15'
        };
        setUser(userData);
        setLoading(false);
        resolve(userData);
      }, 1500);
    });
  };

  const signup = async (userData) => {
    setLoading(true);
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = {
          id: Date.now(),
          ...userData,
          avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70) + 1}`,
          joinDate: new Date().toISOString().split('T')[0]
        };
        setUser(newUser);
        setLoading(false);
        resolve(newUser);
      }, 1500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('devconnect-user');
  };

  const updateProfile = (updatedData) => {
    setUser(prev => {
      const updatedUser = { ...prev, ...updatedData };
      localStorage.setItem('devconnect-user', JSON.stringify(updatedUser));
      return updatedUser;
    });
  };

  const value = {
    user,
    login,
    signup,
    logout,
    updateProfile,
    loading,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};