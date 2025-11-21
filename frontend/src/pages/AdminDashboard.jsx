import React from 'react'
import axios from 'axios'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  Building2,
  LogOut,
  Shield
} from 'lucide-react'
import UsersManagement from '../components/admin/UsersManagement'
import OffersManagement from '../components/admin/OffersManagement'
import EnterprisesManagement from '../components/admin/EnterprisesManagement'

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
  const [stats, setStats] = React.useState({
    totalUtilisateurs: 0,
    totalEtudiants: 0,
    totalEntreprises: 0,
    totalOffres: 0,
    offresActives: 0,
    stagesEnCours: 0
  })

  const [recentActivities, setRecentActivities] = React.useState([])

  React.useEffect(() => {
    const fetchStats = async () => {
      try {
        const [usersRes, offersRes] = await Promise.all([
          axios.get('/api/admin/utilisateurs'),
          axios.get('/api/admin/offres')
        ])

        const users = usersRes.data
        const offers = offersRes.data

        const totalUtilisateurs = users.length
        const totalEtudiants = users.filter(u => u.role?.name === 'ETUDIANT' || u.role === 'ETUDIANT').length
        const totalEntreprises = users.filter(u => u.role?.name === 'ENTREPRISE' || u.role === 'ENTREPRISE').length
        const totalOffres = offers.length

        setStats(prev => ({
          ...prev,
          totalUtilisateurs,
          totalEtudiants,
          totalEntreprises,
          totalOffres
        }))

        const activities = []

        users.slice(-3).reverse().forEach(u => {
          const name = u.user?.name || u.name || u.login || 'Utilisateur'
          const role = u.role?.name || u.role || ''
          activities.push({
            type: 'user',
            title: 'Nouvelle inscription',
            description: `${role || 'Utilisateur'} - ${name}`,
            time: ''
          })
        })

        offers.slice(-3).reverse().forEach(o => {
          activities.push({
            type: 'offer',
            title: 'Nouvelle offre publiée',
            description: `${o.entrepriseNom || 'Entreprise'} - ${o.titre || 'Offre'}`,
            time: ''
          })
        })

        setRecentActivities(activities.slice(0, 5))
      } catch (error) {
        console.error('Error fetching admin stats:', error)
      }
    }

    fetchStats()
  }, [])

  const statCards = [
    { label: 'Total Utilisateurs', value: stats.totalUtilisateurs, color: 'bg-blue-500', icon: Users },
    { label: 'Étudiants', value: stats.totalEtudiants, color: 'bg-green-500', icon: Users },
    { label: 'Entreprises', value: stats.totalEntreprises, color: 'bg-purple-500', icon: Building2 },
    { label: 'Offres totales', value: stats.totalOffres, color: 'bg-yellow-500', icon: Briefcase },
    { label: 'Offres actives', value: stats.offresActives, color: 'bg-indigo-500', icon: Briefcase },
    { label: 'Stages en cours', value: stats.stagesEnCours, color: 'bg-pink-500', icon: Briefcase },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Tableau de bord administrateur</h1>
        <p className="text-gray-500 mt-1">Vue d'ensemble de la plateforme</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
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
          <h3 className="text-lg font-semibold mb-4">Activité récente</h3>
          <div className="space-y-3">
            {recentActivities.length === 0 ? (
              <p className="text-sm text-gray-500">Aucune activité récente</p>
            ) : (
              recentActivities.map((act, idx) => (
                <div
                  key={idx}
                  className={`flex items-center justify-between py-2 ${idx < recentActivities.length - 1 ? 'border-b' : ''}`}
                >
                  <div>
                    <p className="text-sm font-medium">{act.title}</p>
                    <p className="text-xs text-gray-500">{act.description}</p>
                  </div>
                  {act.time && (
                    <span className="text-xs text-gray-500">{act.time}</span>
                  )}
                </div>
              ))
            )}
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
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
