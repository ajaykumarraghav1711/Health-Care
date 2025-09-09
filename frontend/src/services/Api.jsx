import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (userData) => api.post('/auth/login', userData),
  getUser: () => api.get('/auth/user'),
};

// Patients API
export const patientsAPI = {
  getAll: () => api.get('/patients'),
  get: (id) => api.get(`/patients/${id}`),
  create: (patientData) => api.post('/patients', patientData),
  update: (id, patientData) => api.put(`/patients/${id}`, patientData),
  delete: (id) => api.delete(`/patients/${id}`),
};

// Doctors API
export const doctorsAPI = {
  getAll: () => api.get('/doctors'),
  get: (id) => api.get(`/doctors/${id}`),
  create: (doctorData) => api.post('/doctors', doctorData),
  update: (id, doctorData) => api.put(`/doctors/${id}`, doctorData),
  delete: (id) => api.delete(`/doctors/${id}`),
};

// Mappings API
export const mappingsAPI = {
  getAll: () => api.get('/mappings'),
  getByPatient: (patientId) => api.get(`/mappings/${patientId}`),
  create: (mappingData) => api.post('/mappings', mappingData),
  delete: (id) => api.delete(`/mappings/${id}`),
};

export default api;