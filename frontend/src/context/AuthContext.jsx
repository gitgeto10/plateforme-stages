import React, { createContext, useState, useContext, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      setUser(parsedUser)
      axios.defaults.headers.common['Authorization'] = `Bearer ${parsedUser.token}`
    }
    setLoading(false)
  }, [])

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/auth/login', { email, password })
      const userData = response.data
      setUser(userData)
      localStorage.setItem('user', JSON.stringify(userData))
      axios.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`
      return { success: true }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Erreur de connexion' 
      }
    }
  }

  const register = async (userData) => {
    try {
      const response = await axios.post('/api/auth/register', userData)
      return { success: true, data: response.data }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Erreur lors de l\'inscription' 
      }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('user')
    delete axios.defaults.headers.common['Authorization']
  }

  // DEV MODE: Mock login for testing without backend
  const mockLogin = (role) => {
    const mockUsers = {
      ADMIN: {
        id: 1,
        name: 'Admin Demo',
        email: 'admin@demo.com',
        role: 'ADMIN',
        token: 'mock-token-admin'
      },
      ETUDIANT: {
        id: 2,
        name: 'Étudiant Demo',
        email: 'etudiant@demo.com',
        role: 'ETUDIANT',
        token: 'mock-token-etudiant'
      },
      ENTREPRISE: {
        id: 3,
        name: 'Entreprise Demo',
        email: 'entreprise@demo.com',
        role: 'ENTREPRISE',
        token: 'mock-token-entreprise'
      }
    }

    const userData = mockUsers[role]
    if (userData) {
      setUser(userData)
      localStorage.setItem('user', JSON.stringify(userData))
      axios.defaults.headers.common['Authorization'] = `Bearer ${userData.token}`
      return { success: true }
    }
    return { success: false, message: 'Invalid role' }
  }

  const value = {
    user,
    login,
    register,
    logout,
    mockLogin,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
