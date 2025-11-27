import React, { useState, useEffect, useContext } from 'react'
import axios from 'axios'
import { Search, Filter, Eye, Download, Calendar, Briefcase, Building2, Clock, AlertCircle, X, MapPin, Clock as ClockIcon, DollarSign, Calendar as CalendarIcon, FileText, User, Mail, Phone } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const MyApplications = () => {
  const [applications, setApplications] = useState([])
  const [filteredApplications, setFilteredApplications] = useState([])
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedOffer, setSelectedOffer] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [offerDetails, setOfferDetails] = useState(null)
  const [loadingDetails, setLoadingDetails] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    fetchApplications()
  }, [])

  useEffect(() => {
    filterApplications()
  }, [filterStatus, searchTerm, applications])

  const fetchOfferDetails = (application) => {
    if (!application) {
      console.error('Aucune application fournie');
      setError('Impossible de charger les détails de l\'offre: données manquantes');
      return;
    }
    
    try {
      // Utiliser directement les données de l'application
      setOfferDetails({
        id: application.offerId,
        title: application.offerTitle || 'Sans titre',
        description: application.message || 'Aucune description disponible',
        entreprise: application.offre?.entreprise || 'Entreprise non spécifiée',
        ville: application.offre?.ville || 'Ville non spécifiée',
        duree: application.offre?.duree || 'Durée non spécifiée',
        dateDebut: application.offre?.dateDebut || 'Date non spécifiée',
        competences: application.offre?.competences || 'Non spécifiées',
        typeStage: application.offre?.typeStage || 'Type non spécifié',
        remuneration: application.offre?.remuneration || 'Non spécifiée',
        dateOff: application.offre?.dateOff || new Date().toISOString()
      });
      setIsModalOpen(true);
    } catch (error) {
      console.error('Erreur lors de l\'affichage des détails de l\'offre:', error);
      setError('Une erreur est survenue lors de l\'affichage des détails.');
    }
  }

  const fetchApplications = async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Vérifier si l'utilisateur est connecté
      if (!user) {
        throw new Error("Veuillez vous connecter pour voir vos candidatures")
      }
      
      // Récupérer l'ID du compte depuis le contexte d'authentification
      const accountId = user?.accountId || user?.id_acc
      
      if (!accountId) {
        throw new Error("ID de compte non disponible. Veuillez vous reconnecter.")
      }
      
      // Appel à l'API pour récupérer les candidatures
      const response = await axios.get(`/api/candidature/mes/${accountId}`)
      
      // Afficher la structure complète des données reçues
      console.log('Données brutes de l\'API:', response.data);
      
      // Transformer les données de l'API pour correspondre au format attendu par le composant
      const formattedApplications = response.data.map(app => {
        // Afficher la structure de chaque candidature
        console.log('Candidature:', app);
        
        return {
          id: app.id,
          offre: {
            titre: app.offer?.titre || app.offerTitle || 'Sans titre',
            entreprise: app.offer?.creator?.login || 'Entreprise non spécifiée',
            ville: app.offer?.ville || 'Ville non spécifiée',
            duree: app.offer?.duree || 'Durée non spécifiée',
            id: app.offer?.id || app.offer?.id_off || app.offerId // Plusieurs possibilités pour l'ID
          },
          datePostulation: app.createdAt || new Date().toISOString(),
          statut: app.validate === true ? 'Accepté' : 'En attente',
          message: app.message || 'Aucun message',
          cv: app.cvPath ? app.cvPath.split('\\').pop() : 'cv.pdf',
          cvPath: app.cvPath,
          validate: app.validate,
          offerTitle: app.offer?.titre || app.offerTitle || 'Sans titre',
          offerId: app.offer?.id || app.offer?.id_off || app.offerId, // Plusieurs possibilités pour l'ID
          // Ajout de toutes les propriétés de l'offre pour débogage
          _rawOffer: app.offer
        };
      });
      
      setApplications(formattedApplications)
      setLoading(false)
    } catch (error) {
      console.error('Erreur lors de la récupération des candidatures:', error)
      setError('Erreur lors du chargement des candidatures. Veuillez réessayer plus tard.')
      setLoading(false)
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
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        <p className="text-gray-600">Chargement de vos candidatures...</p>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-400 p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <AlertCircle className="h-5 w-5 text-red-400" />
          </div>
          <div className="ml-3">
            <p className="text-sm text-red-700">
              {error}
              {!user && (
                <a href="/login" className="font-medium text-blue-600 hover:text-blue-500 ml-1">
                  Se connecter
                </a>
              )}
            </p>
          </div>
        </div>
      </div>
    )
  }

  // Fonction pour formater la date
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }
    return new Date(dateString).toLocaleDateString('fr-FR', options)
  }

  return (
    <>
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

              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <Calendar className="h-4 w-4 flex-shrink-0" />
                <span>Postulé le {formatDate(application.datePostulation)}</span>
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
                <button 
                  onClick={() => fetchOfferDetails(application)}
                  className="px-3 py-1 text-sm bg-blue-500 hover:bg-blue-600 text-white rounded"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  disabled={!(application.offre?.id || application.offerId || application._rawOffer?.id)}
                >
                  <Eye className="h-4 w-4" />
                  Voir les détails
                </button>
                <a
                  href={`/api/candidature/cv/${application.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-primary-700 bg-primary-100 hover:bg-primary-200"
                  onClick={(e) => {
                    e.preventDefault();
                    window.open(`/api/candidature/cv/${application.id}`, '_blank');
                  }}
                >
                  <Download className="h-4 w-4 mr-1" />
                  Télécharger
                </a>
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

    {/* Modal de détails de l'offre */}
    {isModalOpen && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          {loadingDetails ? (
            <div className="p-8 flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : offerDetails ? (
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{offerDetails.title || 'Sans titre'}</h2>
                  <p className="text-gray-600">{offerDetails.entreprise || 'Entreprise non spécifiée'}</p>
                </div>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-gray-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Ville</p>
                      <p className="font-medium">{offerDetails.ville || 'Non spécifiée'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ClockIcon className="h-5 w-5 text-gray-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Durée</p>
                      <p className="font-medium">{offerDetails.duree || 'Non spécifiée'}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CalendarIcon className="h-5 w-5 text-gray-500 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-500">Date de début</p>
                      <p className="font-medium">
                        {offerDetails.dateDebut || 'Non spécifiée'}
                      </p>
                    </div>
                  </div>
                </div>

                {offerDetails.description && (
                  <div className="border-t pt-4">
                    <h3 className="text-lg font-semibold mb-2">Description du poste</h3>
                    <p className="text-gray-700 whitespace-pre-line">
                      {offerDetails.description}
                    </p>
                  </div>
                )}

                {offerDetails.competences && (
                  <div className="border-t pt-4">
                    <h3 className="text-lg font-semibold mb-2">Compétences requises</h3>
                    <p className="text-gray-700">{offerDetails.competences}</p>
                  </div>
                )}

                {offerDetails.typeStage && (
                  <div className="border-t pt-4">
                    <h3 className="text-lg font-semibold mb-2">Type de stage</h3>
                    <p className="text-gray-700">{offerDetails.typeStage}</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-red-500">Impossible de charger les détails de l'offre</p>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="mt-4 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-md"
              >
                Fermer
              </button>
            </div>
          )}
        </div>
      </div>
    )}
  </>
  )
}

export default MyApplications
