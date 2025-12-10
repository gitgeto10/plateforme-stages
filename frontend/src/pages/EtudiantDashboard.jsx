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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Sidebar moderne */}
      <div className="fixed inset-y-0 left-0 w-72 bg-white shadow-2xl border-r border-gray-100">
        <div className="flex flex-col h-full">
          {/* Logo avec gradient */}
          <div className="px-6 py-6 border-b border-gray-100">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="h-12 w-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <GraduationCap className="h-7 w-7 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Espace Étudiant
                </h1>
                <p className="text-xs text-gray-500 font-medium">Gestion de stages</p>
              </div>
            </div>
          </div>

          {/* User info avec design moderne */}
          <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-br from-indigo-50 to-purple-50">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                {user?.prenom?.[0]}{user?.nom?.[0]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-gray-900 truncate">
                  {user?.prenom} {user?.nom}
                </p>
                <p className="text-xs text-indigo-600 font-medium">{user?.filiere}</p>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="px-2 py-1 bg-white rounded-md text-gray-600 font-medium border border-gray-200">
                {user?.niveau}
              </span>
              <span className="text-gray-500 truncate ml-2">{user?.email}</span>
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
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-105'
                      : 'text-gray-700 hover:bg-gray-50 hover:scale-102'
                  }`}
                >
                  <div className={`${active ? 'bg-white/20' : 'bg-gray-100 group-hover:bg-indigo-100'} p-2 rounded-lg transition-colors`}>
                    <Icon className={`h-5 w-5 ${active ? 'text-white' : 'text-gray-600 group-hover:text-indigo-600'}`} />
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
    setStats({
      offresDisponibles: 24,
      candidaturesEnvoyees: 5,
      candidaturesEnAttente: 2,
      stageEnCours: false
    })
  }, [])

  const statCards = [
    { label: 'Offres disponibles', value: stats.offresDisponibles, gradient: 'from-blue-500 to-cyan-600', icon: Briefcase },
    { label: 'Candidatures envoyées', value: stats.candidaturesEnvoyees, gradient: 'from-purple-500 to-pink-600', icon: FileText },
    { label: 'En attente de réponse', value: stats.candidaturesEnAttente, gradient: 'from-amber-500 to-orange-600', icon: FileText },
  ]

  return (
    <div className="space-y-8">
      {/* En-tête avec gradient */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 shadow-2xl">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-white mb-3">
            Bienvenue, {user?.prenom} {user?.nom} ! 👋
          </h1>
          <p className="text-indigo-100 text-lg">Voici un aperçu de votre activité de stages</p>
        </div>
      </div>

      {/* Statistiques avec gradients */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="group bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-2">{stat.label}</p>
                  <p className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                </div>
                <div className={`bg-gradient-to-br ${stat.gradient} p-4 rounded-xl shadow-lg group-hover:scale-110 transition-transform`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Contenu principal avec design moderne */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Actions rapides */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="h-2 w-2 bg-indigo-600 rounded-full"></div>
            Actions rapides
          </h3>
          <div className="space-y-3">
            <Link to="/etudiant/offres" className="group block p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Parcourir les offres</p>
                  <p className="text-xs text-gray-500">Découvrir les opportunités de stage</p>
                </div>
              </div>
            </Link>
            <Link to="/etudiant/candidatures" className="group block p-4 border-2 border-gray-200 rounded-xl hover:border-purple-300 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 transition-all">
              <div className="flex items-center gap-4">
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">Suivre mes candidatures</p>
                  <p className="text-xs text-gray-500">Consulter le statut de mes candidatures</p>
                </div>
              </div>
            </Link>
            {stats.stageEnCours && (
              <Link to="/etudiant/stage" className="group block p-4 border-2 border-gray-200 rounded-xl hover:border-emerald-300 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-teal-50 transition-all">
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-3 rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                    <MessageSquare className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Mon stage actuel</p>
                    <p className="text-xs text-gray-500">Communiquer avec l'entreprise</p>
                  </div>
                </div>
              </Link>
            )}
          </div>
        </div>

        {/* Profil */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
            Profil
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
              <span className="text-sm font-semibold text-gray-700">Filière</span>
              <span className="text-sm font-bold text-indigo-600">{user?.filiere}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
              <span className="text-sm font-semibold text-gray-700">Niveau</span>
              <span className="text-sm font-bold text-purple-600">{user?.niveau}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100">
              <span className="text-sm font-semibold text-gray-700">Email</span>
              <span className="text-sm font-bold text-emerald-600 truncate ml-2">{user?.email}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Call to action */}
      {!stats.stageEnCours && (
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-8 flex items-center gap-6">
            <div className="flex-shrink-0">
              <div className="h-20 w-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/30">
                <Briefcase className="h-10 w-10 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-2">Trouvez votre stage idéal</h3>
              <p className="text-indigo-100">
                Parcourez les offres de stage et postulez dès maintenant pour démarrer votre carrière professionnelle.
              </p>
            </div>
            <Link to="/etudiant/offres" className="flex-shrink-0 bg-white hover:bg-gray-50 text-indigo-600 font-bold px-8 py-4 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
              Voir les offres
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default EtudiantDashboard