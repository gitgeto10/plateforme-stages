import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  LogOut, 
  Plus,
  Search,
  Filter,
  Building2
} from 'lucide-react'
import axios from 'axios'
import OffersList from '../components/entreprise/OffersList'
import CreateOffer from '../components/entreprise/CreateOffer'
import ApplicationsManagement from '../components/entreprise/ApplicationsManagement'
import InternshipsManagement from '../components/entreprise/InternshipsManagement'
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
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-lg">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center gap-3 px-6 py-6 border-b">
            <div className="h-10 w-10 bg-primary-600 rounded-lg flex items-center justify-center">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Entreprise</h1>
              <p className="text-xs text-gray-500">Gestion de stages</p>
            </div>
          </div>

          {/* User info */}
          <div className="px-6 py-4 border-b bg-gray-50">
            <p className="text-sm font-medium text-gray-900">{user?.nomEntreprise || 'Entreprise'}</p>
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
                      ? 'bg-primary-50 text-primary-700 font-medium'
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
            <Route path="offres" element={<OffersList />} />
            <Route path="offres/nouvelle" element={<CreateOffer />} />
            <Route path="offres/:id" element={<OfferDetails />} />
            <Route path="offres/:id/modifier" element={<OfferEdit />} />
            <Route path="candidatures" element={<ApplicationsManagement />} />
            <Route path="stages" element={<InternshipsManagement />} />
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
    candidaturesAcceptees: 0
  })
  const [recentActivities, setRecentActivities] = useState([])

  const { user } = useAuth()

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (!user) {
          setStats({
            totalOffres: 0,
            candidaturesEnAttente: 0,
            stagesEnCours: 0,
            candidaturesAcceptees: 0
          })
          setRecentActivities([])
          return
        }

        // Récupérer les offres de l'entreprise connectée depuis le backend
        const offersResponse = await axios.get(`/api/offers/creator/${user.accountId}`)
        const offers = offersResponse.data || []

        console.log('Offers fetched:', offers) // DEBUG

        // Total d'offres
        const totalOffres = offers.length

        // Candidatures en attente / acceptées / stages en cours + activités récentes
        let candidaturesEnAttente = 0
        let candidaturesAcceptees = 0
        let stagesEnCours = 0
        const activities = []

        // Ajouter les offres publiées comme activités
        offers.forEach((o, offerIndex) => {
          activities.push({
            id: `offer-${o.id_off}`,
            type: 'Offre publiée',
            offerTitle: o.titre || 'Offre sans titre',
            timeAgo: `Il y a ${(totalOffres - offerIndex) * 2}h` // Plus anciennes = plus loin dans le temps
          })

          if (Array.isArray(o.applications)) {
            console.log(`Offer ${o.titre} has ${o.applications.length} applications`) // DEBUG
            o.applications.forEach((app, appIndex) => {
              const status = (app.status || '').toLowerCase()
              if (status === 'pending' || status === 'en_attente') {
                candidaturesEnAttente += 1
              }
              if (status === 'accepted' || status === 'acceptee' || status === 'acceptée') {
                candidaturesAcceptees += 1
              }
              if (status === 'in_progress' || status === 'en_cours') {
                stagesEnCours += 1
              }

              // Ajouter à activités récentes
              let activityType = 'Nouvelle candidature'
              let timeAgo = `Il y a ${appIndex + 1}h`
              if (status === 'accepted' || status === 'acceptee' || status === 'acceptée') {
                activityType = 'Candidature acceptée'
                timeAgo = `Il y a ${appIndex + 2}h`
              }
              if (status === 'in_progress' || status === 'en_cours') {
                activityType = 'Stage démarré'
                timeAgo = `Il y a ${appIndex + 3}h`
              }

              activities.push({
                id: `app-${o.id_off}-${appIndex}`,
                type: activityType,
                offerTitle: o.titre || 'Offre sans titre',
                timeAgo: timeAgo
              })
            })
          }
        })

        // Trier par ordre décroissant et garder les 3 dernières activités
        const sortedActivities = activities.reverse().slice(0, 3)

        setStats({
          totalOffres,
          candidaturesEnAttente,
          stagesEnCours,
          candidaturesAcceptees
        })
        setRecentActivities(sortedActivities)
      } catch (error) {
        console.error('Erreur lors du chargement des statistiques entreprise :', error)
      }
    }

    fetchStats()
  }, [user])

  const statCards = [
    { label: 'Offres publiées', value: stats.totalOffres, color: 'bg-blue-500', icon: Briefcase },
    { label: 'Candidatures en attente', value: stats.candidaturesEnAttente, color: 'bg-yellow-500', icon: Users },
    { label: 'Stages en cours', value: stats.stagesEnCours, color: 'bg-green-500', icon: Briefcase },
    { label: 'Candidatures acceptées', value: stats.candidaturesAcceptees, color: 'bg-purple-500', icon: Users },
  ]

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-gray-500 mt-1">Vue d'ensemble de votre activité</p>
        </div>
        <Link to="/entreprise/offres/nouvelle" className="btn-primary flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Nouvelle offre
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          <h3 className="text-lg font-semibold mb-4">Activité récente</h3>
          <div className="space-y-3">
            {recentActivities.length === 0 ? (
              <p className="text-sm text-gray-500">Aucune activité récente</p>
            ) : (
              recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between py-2 border-b">
                  <div>
                    <p className="text-sm font-medium">{activity.type}</p>
                    <p className="text-xs text-gray-500">{activity.offerTitle}</p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.timeAgo}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Actions rapides</h3>
          <div className="space-y-3">
            <Link to="/entreprise/offres/nouvelle" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Plus className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="text-sm font-medium">Publier une offre</p>
                  <p className="text-xs text-gray-500">Créer une nouvelle offre de stage</p>
                </div>
              </div>
            </Link>
            <Link to="/entreprise/candidatures" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="text-sm font-medium">Gérer les candidatures</p>
                  <p className="text-xs text-gray-500">Consulter et répondre aux candidatures</p>
                </div>
              </div>
            </Link>
            <Link to="/entreprise/stages" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="text-sm font-medium">Suivre les stages</p>
                  <p className="text-xs text-gray-500">Gérer les stages en cours</p>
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
