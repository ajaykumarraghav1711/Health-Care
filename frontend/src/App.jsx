import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './components/AuthContext.jsx';
import Navbar from './pages/NavBar.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/RegisterPage.jsx';
import Patients from './pages/Patient.jsx';
import Doctors from './pages/Doctors';
import Mappings from './pages/Mappings';
import 'bootstrap/dist/css/bootstrap.min.css';

function ProtectedRoute({ children }) {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Navbar />
          <div className="container mt-4">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route 
                path="/patients" 
                element={
                  <ProtectedRoute>
                    <Patients />
                  </ProtectedRoute>
                } 
              />

              <Route 
                path="/doctors" 
                element={
                  <ProtectedRoute>
                    <Doctors />
                  </ProtectedRoute>
                } 
              />

              <Route 
                path="/mappings" 
                element={
                  <ProtectedRoute>
                    <Mappings />
                  </ProtectedRoute>
                } 
              /><Route path="/" element={<Navigate to="/login" />} />

            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
