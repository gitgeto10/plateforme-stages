import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { 
  LayoutDashboard, 
  Briefcase, 
  FileText, 
  MessageSquare,
  LogOut,
  GraduationCap
} from 'lucide-react'
import AvailableOffers from '../components/etudiant/AvailableOffers'
import MyApplications from '../components/etudiant/MyApplications'
import CurrentInternship from '../components/etudiant/CurrentInternship'

const EtudiantDashboard = () => {
  const { user, logout } = useAuth()
  const location = useLocation()

  const navigation = [
    { name: 'Tableau de bord', path: '/etudiant', icon: LayoutDashboard },
    { name: 'Offres disponibles', path: '/etudiant/offres', icon: Briefcase },
    { name: 'Mes candidatures', path: '/etudiant/candidatures', icon: FileText },
    { name: 'Mon stage', path: '/etudiant/stage', icon: MessageSquare },
  ]

  const isActive = (path) => {
    if (path === '/etudiant') {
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
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Étudiant</h1>
              <p className="text-xs text-gray-500">Gestion de stages</p>
            </div>
          </div>

          {/* User info */}
          <div className="px-6 py-4 border-b bg-gray-50">
            <p className="text-sm font-medium text-gray-900">
              {user?.prenom} {user?.nom}
            </p>
            <p className="text-xs text-gray-500">{user?.filiere} - {user?.niveau}</p>
            <p className="text-xs text-gray-500 mt-1">{user?.email}</p>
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
            <Route path="offres" element={<AvailableOffers />} />
            <Route path="candidatures" element={<MyApplications />} />
            <Route path="stage" element={<CurrentInternship />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

const DashboardOverview = () => {
  const { user } = useAuth()
  const [stats, setStats] = React.useState({
    offresDisponibles: 0,
    candidaturesEnvoyees: 0,
    candidaturesEnAttente: 0,
    stageEnCours: false
  })

  React.useEffect(() => {
    // Fetch stats from API
    // Mock data for now
    setStats({
      offresDisponibles: 24,
      candidaturesEnvoyees: 5,
      candidaturesEnAttente: 2,
      stageEnCours: false
    })
  }, [])

  const statCards = [
    { label: 'Offres disponibles', value: stats.offresDisponibles, color: 'bg-blue-500', icon: Briefcase },
    { label: 'Candidatures envoyées', value: stats.candidaturesEnvoyees, color: 'bg-purple-500', icon: FileText },
    { label: 'En attente de réponse', value: stats.candidaturesEnAttente, color: 'bg-yellow-500', icon: FileText },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Bienvenue, {user?.prenom} {user?.nom}!
        </h1>
        <p className="text-gray-500 mt-1">Voici un aperçu de votre activité</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
            <Link to="/etudiant/offres" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <Briefcase className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="text-sm font-medium">Parcourir les offres</p>
                  <p className="text-xs text-gray-500">Découvrir les opportunités de stage</p>
                </div>
              </div>
            </Link>
            <Link to="/etudiant/candidatures" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="text-sm font-medium">Suivre mes candidatures</p>
                  <p className="text-xs text-gray-500">Consulter le statut de mes candidatures</p>
                </div>
              </div>
            </Link>
            {stats.stageEnCours && (
              <Link to="/etudiant/stage" className="block p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-5 w-5 text-primary-600" />
                  <div>
                    <p className="text-sm font-medium">Mon stage actuel</p>
                    <p className="text-xs text-gray-500">Communiquer avec l'entreprise</p>
                  </div>
                </div>
              </Link>
            )}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Profil</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Filière</span>
              <span className="text-sm font-medium">{user?.filiere}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Niveau</span>
              <span className="text-sm font-medium">{user?.niveau}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600">Email</span>
              <span className="text-sm font-medium">{user?.email}</span>
            </div>
          </div>
        </div>
      </div>

      {!stats.stageEnCours && (
        <div className="card bg-gradient-to-r from-primary-50 to-accent-50 border-primary-200">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-1">Trouvez votre stage idéal</h3>
              <p className="text-sm text-gray-600">
                Parcourez les offres de stage et postulez dès maintenant pour démarrer votre carrière professionnelle.
              </p>
            </div>
            <Link to="/etudiant/offres" className="btn-primary whitespace-nowrap">
              Voir les offres
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default EtudiantDashboard
