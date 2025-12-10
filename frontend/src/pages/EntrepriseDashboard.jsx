import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  LogOut, 
  Plus,
  Building2,
  TrendingUp,
  Activity
} from 'lucide-react'
import axios from 'axios'
import OffersList from '../components/entreprise/OffersList'
import CreateOffer from '../components/entreprise/CreateOffer'
import CandidaturesList from '../components/entreprise/CandidaturesList'
import StagesEnCours from '../components/entreprise/StagesEnCours'
import OfferDetails from '../components/entreprise/OfferDetails'
import OfferEdit from '../components/entreprise/OfferEdit'

const EntrepriseDashboard = () => {
  const { user, logout } = useAuth()
  const location = useLocation()

  const navigation = [
    { name: 'Tableau de bord', path: '/entreprise', icon: LayoutDashboard },
    { name: 'Mes offres', path: '/entreprise/offres', icon: Briefcase },
    { name: 'Candidatures', path: '/entreprise/candidatures', icon: Users },
    { name: 'Stages en cours', path: '/entreprise/stages', icon: Briefcase },
  ]

  const isActive = (path) => {
    if (path === '/entreprise') {
      return location.pathname === path
    }
    return location.pathname.startsWith(path)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-slate-50 to-blue-50">
      {/* Sidebar moderne */}
      <div className="fixed inset-y-0 left-0 w-72 bg-white shadow-2xl border-r border-gray-100 z-50">
        <div className="flex flex-col h-full">
          {/* Logo avec gradient */}
          <div className="px-6 py-6 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="h-12 w-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Building2 className="h-7 w-7 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Espace Entreprise
                </h1>
                <p className="text-xs text-gray-500 font-medium">Gestion de stages</p>
              </div>
            </div>
          </div>

          {/* User info moderne */}
          <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-br from-blue-50 to-cyan-50">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                {user?.nomEntreprise?.[0]?.toUpperCase() || 'E'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">
                  {user?.nomEntreprise || 'Entreprise'}
                </p>
                <p className="text-xs text-blue-600 font-medium truncate">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation moderne */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon
              const active = isActive(item.path)
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`group flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30 scale-105'
                      : 'text-gray-700 hover:bg-gray-50 hover:scale-102'
                  }`}
                >
                  <div className={`${active ? 'bg-white/20' : 'bg-gray-100 group-hover:bg-blue-100'} p-2 rounded-lg transition-colors`}>
                    <Icon className={`h-5 w-5 ${active ? 'text-white' : 'text-gray-600 group-hover:text-blue-600'}`} />
                  </div>
                  <span className={`font-medium ${active ? 'text-white' : 'text-gray-700'}`}>
                    {item.name}
                  </span>
                </Link>
              )
            })}
          </nav>

          {/* Logout moderne */}
          <div className="p-4 border-t border-gray-100">
            <button
              onClick={logout}
              className="group flex items-center gap-4 px-4 py-3.5 rounded-xl text-red-600 hover:bg-red-50 transition-all w-full border-2 border-transparent hover:border-red-200"
            >
              <div className="bg-red-100 group-hover:bg-red-200 p-2 rounded-lg transition-colors">
                <LogOut className="h-5 w-5" />
              </div>
              <span className="font-medium">Déconnexion</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="pl-72">
        <div className="p-8">
          <Routes>
            <Route index element={<DashboardOverview />} />
            <Route path="offres" element={<OffersList />} />
            <Route path="offres/nouvelle" element={<CreateOffer />} />
            <Route path="offres/:id" element={<OfferDetails />} />
            <Route path="offres/:id/modifier" element={<OfferEdit />} />
            <Route path="candidatures" element={<CandidaturesList />} />
            <Route path="stages" element={<StagesEnCours />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

const DashboardOverview = () => {
  const [stats, setStats] = useState({
    totalOffres: 0,
    candidaturesEnAttente: 0,
    stagesEnCours: 0,
    candidaturesAcceptees: 0,
    candidaturesRefusees: 0,
    totalCandidatures: 0
  })
  const [recentActivities, setRecentActivities] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (!user || !user.accountId) {
          setStats({
            totalOffres: 0,
            candidaturesEnAttente: 0,
            stagesEnCours: 0,
            candidaturesAcceptees: 0,
            candidaturesRefusees: 0,
            totalCandidatures: 0
          })
          setRecentActivities([])
          setLoading(false)
          return
        }

        // Récupérer les offres de l'entreprise
        const offersResponse = await axios.get(`http://localhost:8080/api/offers/creator/${user.accountId}`, {
          withCredentials: true
        })
        const offers = Array.isArray(offersResponse.data) ? offersResponse.data : []

        // Récupérer toutes les candidatures de l'entreprise
        const candidaturesResponse = await axios.get(`http://localhost:8080/api/candidature/entreprise/${user.accountId}`, {
          withCredentials: true
        })
        const candidatures = Array.isArray(candidaturesResponse.data) ? candidaturesResponse.data : []

        // Calculer les statistiques
        const totalOffres = offers.length
        const totalCandidatures = candidatures.length
        const candidaturesEnAttente = candidatures.filter(c => c.validate === null).length
        const candidaturesAcceptees = candidatures.filter(c => c.validate === true).length
        const candidaturesRefusees = candidatures.filter(c => c.validate === false).length
        const stagesEnCours = candidaturesAcceptees

        // Créer les activités récentes
        const activities = []

        // Ajouter les candidatures récentes
        candidatures
          .sort((a, b) => {
            const dateA = new Date(a.createdAt || a.datePostulation || Date.now())
            const dateB = new Date(b.createdAt || b.datePostulation || Date.now())
            return dateB - dateA
          })
          .slice(0, 10)
          .forEach((candidature) => {
            const candidatureDate = new Date(candidature.createdAt || candidature.datePostulation || Date.now())
            const timeDiff = Date.now() - candidatureDate.getTime()
            const minutesAgo = Math.floor(timeDiff / (1000 * 60))
            const hoursAgo = Math.floor(timeDiff / (1000 * 60 * 60))
            const daysAgo = Math.floor(timeDiff / (1000 * 60 * 60 * 24))
            
            let timeAgo = ''
            if (daysAgo > 0) {
              timeAgo = `Il y a ${daysAgo} jour${daysAgo > 1 ? 's' : ''}`
            } else if (hoursAgo > 0) {
              timeAgo = `Il y a ${hoursAgo}h`
            } else if (minutesAgo > 1) {
              timeAgo = `Il y a ${minutesAgo}min`
            } else {
              // Ignorer les activités de moins d'une minute
              return
            }

            let activityType = 'Nouvelle candidature'
            let icon = '📩'
            if (candidature.validate === true) {
              activityType = 'Candidature acceptée'
              icon = '✅'
            } else if (candidature.validate === false) {
              activityType = 'Candidature refusée'
              icon = '❌'
            }

            activities.push({
              id: `cand-${candidature.id}`,
              type: activityType,
              icon: icon,
              offerTitle: candidature.offerTitle || 'Offre sans titre',
              candidatName: `${candidature.etudiantPrenom || ''} ${candidature.etudiantNom || ''}`.trim() || 'Candidat',
              timeAgo: timeAgo,
              timestamp: candidatureDate.getTime()
            })
          })

        // Trier par date décroissante et limiter à 5
        const sortedActivities = activities
          .sort((a, b) => b.timestamp - a.timestamp)
          .slice(0, 5)

        setStats({ 
          totalOffres, 
          candidaturesEnAttente, 
          stagesEnCours, 
          candidaturesAcceptees,
          candidaturesRefusees,
          totalCandidatures
        })
        setRecentActivities(sortedActivities)
        setError('')
      } catch (error) {
        setError('Impossible de charger les statistiques. Veuillez réessayer.')
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [user])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-gray-600 font-medium mt-4">Chargement des statistiques...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 text-center">
        <p className="text-red-600 font-semibold">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Réessayer
        </button>
      </div>
    )
  }

  const statCards = [
    { 
      label: 'Offres publiées', 
      value: stats.totalOffres, 
      gradient: 'from-blue-500 to-cyan-600', 
      icon: Briefcase,
      description: 'Total d\'offres actives'
    },
    { 
      label: 'Candidatures en attente', 
      value: stats.candidaturesEnAttente, 
      gradient: 'from-amber-500 to-orange-600', 
      icon: Users,
      description: 'À examiner'
    },
    { 
      label: 'Stages en cours', 
      value: stats.stagesEnCours, 
      gradient: 'from-emerald-500 to-teal-600', 
      icon: Briefcase,
      description: 'Stagiaires actifs'
    },
    { 
      label: 'Candidatures acceptées', 
      value: stats.candidaturesAcceptees, 
      gradient: 'from-purple-500 to-pink-600', 
      icon: Users,
      description: 'Total acceptées'
    },
  ]

  return (
    <div className="space-y-8">
      {/* En-tête avec bouton CTA */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 rounded-2xl p-8 shadow-2xl flex-1 w-full">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <TrendingUp className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Tableau de bord</h1>
              <p className="text-blue-100 text-lg">Vue d'ensemble de votre activité de recrutement</p>
            </div>
          </div>
          
          {/* Mini stats dans le header */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-blue-100 text-xs font-medium mb-1">Total candidatures</p>
              <p className="text-3xl font-bold text-white">{stats.totalCandidatures}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-blue-100 text-xs font-medium mb-1">En attente</p>
              <p className="text-3xl font-bold text-white">{stats.candidaturesEnAttente}</p>
            </div>
          </div>
        </div>
        
        <Link 
          to="/entreprise/offres/nouvelle" 
          className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-3 transform hover:scale-105 w-full lg:w-auto justify-center"
        >
          <div className="bg-white/20 p-2 rounded-lg">
            <Plus className="h-6 w-6" />
          </div>
          Nouvelle offre
        </Link>
      </div>

      {/* Statistiques avec gradients */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="group bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-xs text-gray-400">{stat.description}</p>
                </div>
                <div className={`bg-gradient-to-br ${stat.gradient} p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <p className="text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                {stat.value}
              </p>
            </div>
          )
        })}
      </div>

      {/* Contenu principal */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Activité récente */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <div className="h-2 w-2 bg-blue-600 rounded-full animate-pulse"></div>
              Activité récente
            </h3>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Activity className="h-4 w-4" />
              <span>Dernières 24h</span>
            </div>
          </div>
          <div className="space-y-3">
            {recentActivities.length === 0 ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full mb-4">
                  <Users className="h-8 w-8 text-gray-400" />
                </div>
                <p className="text-sm text-gray-500 font-medium">Aucune activité récente</p>
                <p className="text-xs text-gray-400 mt-1">Les nouvelles candidatures apparaîtront ici</p>
              </div>
            ) : (
              recentActivities.map((activity) => (
                <div key={activity.id} className="group flex items-start gap-4 p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-md transition-all">
                  <div className="flex-shrink-0 text-2xl">{activity.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-900 truncate">{activity.type}</p>
                        <p className="text-xs text-gray-500 truncate mt-0.5">{activity.offerTitle}</p>
                        {activity.candidatName && (
                          <p className="text-xs text-blue-600 font-medium mt-1 flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {activity.candidatName}
                          </p>
                        )}
                      </div>
                      <span className="text-xs font-medium text-blue-600 bg-blue-100 px-3 py-1.5 rounded-full whitespace-nowrap group-hover:bg-blue-200 transition-colors">
                        {activity.timeAgo}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          
          {recentActivities.length > 0 && (
            <Link 
              to="/entreprise/candidatures" 
              className="block text-center mt-6 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
            >
              Voir toutes les candidatures →
            </Link>
          )}
        </div>

        {/* Actions rapides */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
            Actions rapides
          </h3>
          <div className="space-y-3">
            <Link to="/entreprise/offres/nouvelle" className="group block p-5 border-2 border-gray-200 rounded-xl hover:border-indigo-300 hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                  <Plus className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900">Publier une offre</p>
                  <p className="text-xs text-gray-500 mt-0.5">Créer une nouvelle offre de stage</p>
                </div>
              </div>
            </Link>
            
            <Link to="/entreprise/candidatures" className="group block p-5 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 transition-all hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900">Gérer les candidatures</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {stats.candidaturesEnAttente > 0 
                      ? `${stats.candidaturesEnAttente} en attente` 
                      : 'Consulter et répondre aux candidatures'}
                  </p>
                </div>
                {stats.candidaturesEnAttente > 0 && (
                  <div className="bg-amber-500 text-white text-xs font-bold px-2.5 py-1 rounded-full">
                    {stats.candidaturesEnAttente}
                  </div>
                )}
              </div>
            </Link>
            
            <Link to="/entreprise/stages" className="group block p-5 border-2 border-gray-200 rounded-xl hover:border-emerald-300 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 transition-all hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900">Suivre les stages</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {stats.stagesEnCours > 0 
                      ? `${stats.stagesEnCours} stage${stats.stagesEnCours > 1 ? 's' : ''} en cours` 
                      : 'Gérer les stages en cours'}
                  </p>
                </div>
              </div>
            </Link>

            <Link to="/entreprise/offres" className="group block p-5 border-2 border-gray-200 rounded-xl hover:border-purple-300 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-gray-900">Mes offres</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {stats.totalOffres > 0 
                      ? `${stats.totalOffres} offre${stats.totalOffres > 1 ? 's' : ''} publiée${stats.totalOffres > 1 ? 's' : ''}` 
                      : 'Gérer mes offres de stage'}
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EntrepriseDashboard