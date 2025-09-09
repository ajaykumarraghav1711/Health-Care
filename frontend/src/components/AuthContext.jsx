import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../services/Api.jsx';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      authAPI.getUser()
        .then(response => {
          setCurrentUser(response.data);
        })
        .catch(error => {
          console.error('Failed to get user:', error);
          localStorage.removeItem('token');
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      const { token } = response.data;
      localStorage.setItem('token', token);
      
      const userResponse = await authAPI.getUser();
      setCurrentUser(userResponse.data);
      
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Registration failed' 
      };
    }
  };

  const login = async (userData) => {
    try {
      const response = await authAPI.login(userData);
      const { token } = response.data;
      localStorage.setItem('token', token);
      
      const userResponse = await authAPI.getUser();
      setCurrentUser(userResponse.data);
      
      return { success: true };
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    register,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};