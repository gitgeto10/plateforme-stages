import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, Filter, Eye, Download, Calendar, Briefcase, Building2, Clock } from 'lucide-react'

const MyApplications = () => {
  const [applications, setApplications] = useState([])
  const [filteredApplications, setFilteredApplications] = useState([])
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchApplications()
  }, [])

  useEffect(() => {
    filterApplications()
  }, [filterStatus, searchTerm, applications])

  const fetchApplications = async () => {
    try {
      // Replace with actual API call
      // const response = await axios.get('/api/etudiant/candidatures')
      // setApplications(response.data)
      
      // Mock data
      const mockApplications = [
        {
          id: 1,
          offre: {
            titre: 'Développeur Full Stack',
            entreprise: 'TechCorp',
            ville: 'Casablanca',
            duree: '3 mois'
          },
          datePostulation: '2024-01-15T10:30:00',
          statut: 'En attente',
          message: 'Je suis très intéressé par cette opportunité...',
          cv: 'cv_mohammed.pdf'
        },
        {
          id: 2,
          offre: {
            titre: 'Data Analyst',
            entreprise: 'DataSolutions',
            ville: 'Marrakech',
            duree: '6 mois'
          },
          datePostulation: '2024-01-12T14:20:00',
          statut: 'Accepté',
          message: 'Expert en analyse de données...',
          cv: 'cv_mohammed.pdf',
          dateReponse: '2024-01-18T09:00:00',
          commentaire: 'Félicitations! Nous aimerions vous accueillir dans notre équipe.'
        },
        {
          id: 3,
          offre: {
            titre: 'Designer UI/UX',
            entreprise: 'DesignHub',
            ville: 'Rabat',
            duree: '4 mois'
          },
          datePostulation: '2024-01-10T16:45:00',
          statut: 'Refusé',
          message: 'Passionné par le design...',
          cv: 'cv_mohammed.pdf',
          dateReponse: '2024-01-17T11:30:00',
          commentaire: 'Merci pour votre candidature. Malheureusement, nous avons choisi un autre candidat.'
        },
        {
          id: 4,
          offre: {
            titre: 'Assistant Marketing Digital',
            entreprise: 'MarketPro',
            ville: 'Casablanca',
            duree: '3 mois'
          },
          datePostulation: '2024-01-08T09:15:00',
          statut: 'En attente',
          message: 'Intéressé par le marketing digital...',
          cv: 'cv_mohammed.pdf'
        },
        {
          id: 5,
          offre: {
            titre: 'Développeur Mobile',
            entreprise: 'AppWorks',
            ville: 'Tanger',
            duree: '5 mois'
          },
          datePostulation: '2024-01-05T13:00:00',
          statut: 'En attente',
          message: 'Expérience en développement mobile...',
          cv: 'cv_mohammed.pdf'
        }
      ]
      setApplications(mockApplications)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching applications:', error)
      setLoading(false)
    }
  }

  const filterApplications = () => {
    let filtered = applications

    if (filterStatus !== 'all') {
      filtered = filtered.filter(app => app.statut === filterStatus)
    }

    if (searchTerm) {
      filtered = filtered.filter(app =>
        app.offre.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        app.offre.entreprise.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredApplications(filtered)
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'En attente':
        return 'bg-yellow-100 text-yellow-700'
      case 'Accepté':
        return 'bg-green-100 text-green-700'
      case 'Refusé':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'En attente':
        return '⏳'
      case 'Accepté':
        return '✅'
      case 'Refusé':
        return '❌'
      default:
        return '📄'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mes candidatures</h1>
        <p className="text-gray-500 mt-1">Suivez l'état de vos candidatures</p>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par titre ou entreprise..."
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              className="input-field pl-10"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">Tous les statuts</option>
              <option value="En attente">En attente</option>
              <option value="Accepté">Accepté</option>
              <option value="Refusé">Refusé</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Total</p>
          <p className="text-3xl font-bold text-gray-900">{applications.length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">En attente</p>
          <p className="text-3xl font-bold text-yellow-600">
            {applications.filter(app => app.statut === 'En attente').length}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Acceptées</p>
          <p className="text-3xl font-bold text-green-600">
            {applications.filter(app => app.statut === 'Accepté').length}
          </p>
        </div>
      </div>

      {/* Applications list */}
      {filteredApplications.length === 0 ? (
        <div className="card text-center py-12">
          <Briefcase className="h-16 w-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">Aucune candidature trouvée</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredApplications.map((application) => (
            <div key={application.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-2xl">{getStatusIcon(application.statut)}</span>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{application.offre.titre}</h3>
                      <p className="text-sm text-gray-600">{application.offre.entreprise}</p>
                    </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.statut)}`}>
                  {application.statut}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Building2 className="h-4 w-4" />
                  <span>{application.offre.entreprise}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Briefcase className="h-4 w-4" />
                  <span>{application.offre.ville}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{application.offre.duree}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>Postulé le {new Date(application.datePostulation).toLocaleDateString('fr-FR')}</span>
                </div>
              </div>

              {application.commentaire && (
                <div className={`p-4 rounded-lg mb-4 ${
                  application.statut === 'Accepté' 
                    ? 'bg-green-50 border border-green-200' 
                    : 'bg-red-50 border border-red-200'
                }`}>
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    {application.statut === 'Accepté' ? 'Message de l\'entreprise:' : 'Motif du refus:'}
                  </p>
                  <p className="text-sm text-gray-700">{application.commentaire}</p>
                  {application.dateReponse && (
                    <p className="text-xs text-gray-500 mt-2">
                      Répondu le {new Date(application.dateReponse).toLocaleDateString('fr-FR')} à {new Date(application.dateReponse).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  )}
                </div>
              )}

              <div className="flex items-center gap-3 pt-4 border-t">
                <button className="flex items-center gap-2 px-4 py-2 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition-colors">
                  <Eye className="h-4 w-4" />
                  Voir les détails
                </button>
                <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                  <Download className="h-4 w-4" />
                  Télécharger mon CV
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary message */}
      {applications.length > 0 && (
        <div className="card bg-primary-50 border-primary-200">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {applications.filter(app => app.statut === 'En attente').length > 0 ? (
                  <>
                    Vous avez {applications.filter(app => app.statut === 'En attente').length} candidature{applications.filter(app => app.statut === 'En attente').length > 1 ? 's' : ''} en attente de réponse.
                  </>
                ) : (
                  'Toutes vos candidatures ont reçu une réponse.'
                )}
              </p>
              <p className="text-xs text-gray-600 mt-1">
                Les entreprises répondent généralement sous 7 jours ouvrables.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default MyApplications
