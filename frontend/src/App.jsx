import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import EntrepriseDashboard from './pages/EntrepriseDashboard'
import EtudiantDashboard from './pages/EtudiantDashboard'
import AdminDashboard from './pages/AdminDashboard'

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth()
  
  if (!user) {
    return <Navigate to="/login" replace />
  }
  
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/login" replace />
  }
  
  return children
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route 
            path="/entreprise/*" 
            element={
              <PrivateRoute allowedRoles={['ENTREPRISE']}>
                <EntrepriseDashboard />
              </PrivateRoute>
            } 
          />
          
          <Route 
            path="/etudiant/*" 
            element={
              <PrivateRoute allowedRoles={['ETUDIANT']}>
                <EtudiantDashboard />
              </PrivateRoute>
            } 
          />
          
          <Route 
            path="/admin/*" 
            element={
              <PrivateRoute allowedRoles={['ADMIN']}>
                <AdminDashboard />
              </PrivateRoute>
            } 
          />
          
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
