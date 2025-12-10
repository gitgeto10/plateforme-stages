import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Building2,
  LogOut,
  Shield,
  TrendingUp,
  Activity
} from 'lucide-react'
import UsersManagement from '../components/admin/UsersManagement'
import OffersManagement from '../components/admin/OffersManagement'
import EnterprisesManagement from '../components/admin/EnterprisesManagement'
import { adminService } from '../services/adminService'

const AdminDashboard = () => {
  const { user, logout } = useAuth()
  const location = useLocation()

  const navigation = [
    { name: 'Tableau de bord', path: '/admin', icon: LayoutDashboard },
    { name: 'Utilisateurs', path: '/admin/utilisateurs', icon: Users },
    { name: 'Offres', path: '/admin/offres', icon: Briefcase },
    { name: 'Entreprises', path: '/admin/entreprises', icon: Building2 },
  ]

  const isActive = (path) => {
    if (path === '/admin') {
      return location.pathname === path
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-6 border-b">
            <div className="h-10 w-10 bg-red-600 rounded-lg flex items-center justify-center">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Administration</h1>
              <p className="text-xs text-gray-500">Gestion de stages</p>
            </div>
          </div>

          {/* User info */}
          <div className="px-6 py-4 border-b bg-gray-50">
            <p className="text-sm font-medium text-gray-900">Administrateur</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive(item.path)
                      ? 'bg-red-50 text-red-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t">
            <button
              onClick={logout}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-all w-full"
            >
              <LogOut className="h-5 w-5" />
              <span>Déconnexion</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="pl-64">
        <div className="p-8">
          <Routes>
            <Route index element={<DashboardOverview />} />
            <Route path="utilisateurs" element={<UsersManagement />} />
            <Route path="offres" element={<OffersManagement />} />
            <Route path="entreprises" element={<EnterprisesManagement />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

const DashboardOverview = () => {
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    students: 0,
    companies: 0,
    admins: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadStatistics()
  }, [])

  const loadStatistics = async () => {
    try {
      setLoading(true)
      const data = await adminService.getStatistics()
      setStats(data)
      setError(null)
    } catch (error) {
      console.error('Erreur chargement statistiques:', error)
      setError('Impossible de charger les statistiques')
      // Données par défaut en cas d'erreur
      setStats({
        total: 0,
        active: 0,
        students: 0,
        companies: 0,
        admins: 0
      })
    } finally {
      setLoading(false)
    }
  }

  const statCards = [
    { 
      label: 'Total Utilisateurs', 
      value: stats.total, 
      color: 'bg-blue-500', 
      icon: Users,
      trend: '+12%',
      trendUp: true
    },
    { 
      label: 'Comptes Actifs', 
      value: stats.active, 
      color: 'bg-green-500', 
      icon: Activity,
      trend: '+8%',
      trendUp: true
    },
    { 
      label: 'Étudiants', 
      value: stats.students, 
      color: 'bg-purple-500', 
      icon: Users,
      trend: '+15%',
      trendUp: true
    },
    { 
      label: 'Entreprises', 
      value: stats.companies, 
      color: 'bg-orange-500', 
      icon: Building2,
      trend: '+5%',
      trendUp: true
    },
    { 
      label: 'Administrateurs', 
      value: stats.admins, 
      color: 'bg-red-500', 
      icon: Shield,
      trend: '0%',
      trendUp: false
    },
    { 
      label: 'Taux d\'activation', 
      value: stats.total > 0 ? `${((stats.active / stats.total) * 100).toFixed(1)}%` : '0%', 
      color: 'bg-indigo-500', 
      icon: TrendingUp,
      trend: '+3%',
      trendUp: true
    },
  ]

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord administrateur</h1>
          <p className="text-gray-500 mt-1">Vue d'ensemble de la plateforme</p>
        </div>
        <button
          onClick={loadStatistics}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
        >
          <Activity className="h-4 w-4" />
          Actualiser
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          ⚠️ {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  {stat.trend && (
                    <div className="flex items-center gap-1 mt-2">
                      <TrendingUp 
                        className={`h-4 w-4 ${stat.trendUp ? 'text-green-500' : 'text-red-500'}`} 
                      />
                      <span className={`text-sm ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                        {stat.trend}
                      </span>
                      <span className="text-xs text-gray-500">vs mois dernier</span>
                    </div>
                  )}
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Graphique de répartition */}
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Répartition des Comptes</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Étudiants</span>
              <span className="font-semibold text-purple-600">
                {stats.students} ({stats.total > 0 ? ((stats.students / stats.total) * 100).toFixed(1) : 0}%)
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${stats.total > 0 ? (stats.students / stats.total) * 100 : 0}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Entreprises</span>
              <span className="font-semibold text-orange-600">
                {stats.companies} ({stats.total > 0 ? ((stats.companies / stats.total) * 100).toFixed(1) : 0}%)
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-orange-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${stats.total > 0 ? (stats.companies / stats.total) * 100 : 0}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Administrateurs</span>
              <span className="font-semibold text-red-600">
                {stats.admins} ({stats.total > 0 ? ((stats.admins / stats.total) * 100).toFixed(1) : 0}%)
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-red-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${stats.total > 0 ? (stats.admins / stats.total) * 100 : 0}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Actions rapides</h3>
          <div className="space-y-3">
            <Link to="/admin/utilisateurs" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-medium">Gérer les utilisateurs</p>
                  <p className="text-xs text-gray-500">Créer, modifier ou supprimer des utilisateurs</p>
                </div>
              </div>
            </Link>
            <Link to="/admin/offres" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-medium">Superviser les offres</p>
                  <p className="text-xs text-gray-500">Consulter et gérer toutes les offres</p>
                </div>
              </div>
            </Link>
            <Link to="/admin/entreprises" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Building2 className="h-5 w-5 text-red-600" />
                <div>
                  <p className="text-sm font-medium">Gérer les entreprises</p>
                  <p className="text-xs text-gray-500">Superviser les comptes entreprises</p>
                </div>
              </div>
            </Link>
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Statistiques en temps réel</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Total utilisateurs</p>
                  <p className="text-xs text-gray-500">Tous comptes confondus</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
            </div>

            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-green-500 rounded-full flex items-center justify-center">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Comptes actifs</p>
                  <p className="text-xs text-gray-500">Utilisateurs connectés</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>

            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 bg-purple-500 rounded-full flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Étudiants inscrits</p>
                  <p className="text-xs text-gray-500">Comptes étudiants validés</p>
                </div>
              </div>
              <p className="text-2xl font-bold text-purple-600">{stats.students}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-r from-red-50 to-pink-50 border-red-200">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">Panneau d'administration</h3>
            <p className="text-sm text-gray-600">
              Vous disposez d'un accès complet pour gérer tous les aspects de la plateforme. 
              {stats.total > 0 && ` Actuellement ${stats.total} utilisateur${stats.total > 1 ? 's' : ''} inscrit${stats.total > 1 ? 's' : ''}.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard