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

  const fetchOfferDetails = async (application) => {
    if (!application) {
      console.error('Aucune application fournie');
      setError('Impossible de charger les détails de l\'offre: données manquantes');
      return;
    }
    
    try {
      setLoadingDetails(true);
      
      // Récupérer les détails complets de l'offre depuis l'API
      const offerId = application.offer?.id || application.offerId || application._rawOffer?.id;
      if (!offerId) {
        throw new Error('ID de l\'offre non disponible');
      }
      
      const response = await axios.get(`/api/offers/${offerId}`);
      const offerData = response.data;
      
      // Formater les données pour l'affichage
      setOfferDetails({
        id: offerData.id_off,
        title: offerData.titre || 'Sans titre',
        description: offerData.description || 'Aucune description disponible',
        entreprise: offerData.creator?.name || offerData.creator?.login || 'Entreprise non spécifiée',
        ville: offerData.ville || 'Ville non spécifiée',
        adresse: offerData.adresse || 'Non spécifiée',
        duree: offerData.duree || 'Durée non spécifiée',
        dateDebut: offerData.dateOff ? new Date(offerData.dateOff).toLocaleDateString('fr-FR') : 'Non spécifiée',
        dateFin: offerData.dateEnd ? new Date(offerData.dateEnd).toLocaleDateString('fr-FR') : 'Non spécifiée',
        competences: offerData.competences || 'Non spécifiées',
        typeStage: offerData.typeStage || 'Type non spécifié',
        remuneration: offerData.remuneration || 'Non spécifiée',
        nombrePlaces: offerData.nombrePlaces || 1,
        filiere: offerData.filiere || 'Toutes filières',
        datePublication: offerData.dateCreation ? new Date(offerData.dateCreation).toLocaleDateString('fr-FR') : 'Date inconnue',
        emailContact: offerData.creator?.email || 'Non disponible',
        telephone: offerData.creator?.telephone || 'Non disponible'
      });
      
      setIsModalOpen(true);
    } catch (error) {
      console.error('Erreur lors de la récupération des détails de l\'offre:', error);
      
      // En cas d'erreur, essayer d'afficher au moins les informations de base disponibles
      if (application) {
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
      } else {
        setError('Impossible de charger les détails de l\'offre. Veuillez réessayer.');
      }
    } finally {
      setLoadingDetails(false);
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
            titre: app.offerTitle || 'Sans titre',
            entreprise: app.entreprise || 'Entreprise non spécifiée',
            ville: app.ville || 'Ville non spécifiée',
            duree: app.duree || 'Durée non spécifiée',
            typeStage: app.typeStage || 'Type non spécifié',
            remuneration: app.remuneration || 'Non spécifiée',
            id: app.offerId,
            description: app.offerDescription || 'Aucune description disponible',
            emailContact: app.emailContact || 'Non disponible',
            telephone: app.telephone || 'Non disponible'
          },
          datePostulation: app.createdAt || new Date().toISOString(),
          statut: app.validate === true ? 'Accepté' : 'En attente',
          message: app.message || 'Aucun message',
          cv: app.cvPath ? app.cvPath.split('\\').pop() : 'cv.pdf',
          cvPath: app.cvPath,
          validate: app.validate,
          offerTitle: app.offerTitle || 'Sans titre',
          offerId: app.offerId,
          // Ajout des détails supplémentaires pour la modale
          entreprise: app.entreprise,
          emailContact: app.emailContact,
          telephone: app.telephone,
          typeStage: app.typeStage,
          remuneration: app.remuneration,
          description: app.offerDescription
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

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mes candidatures</h1>
          <p className="text-gray-500">Gérez l'ensemble de vos candidatures en un seul endroit</p>
        </div>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              placeholder="Rechercher une candidature..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter className="h-5 w-5 text-gray-400" />
            </div>
            <select
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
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

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Total des candidatures */}
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600 mr-4">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Total des candidatures</p>
              <p className="text-2xl font-semibold text-gray-900">{applications.length}</p>
            </div>
          </div>
        </div>
        
        {/* Candidatures en attente */}
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 text-yellow-600 mr-4">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">En attente</p>
              <p className="text-2xl font-semibold text-yellow-600">
                {applications.filter(app => app.statut === 'En attente').length}
              </p>
            </div>
          </div>
        </div>
        
        {/* Candidatures acceptées */}
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600 mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Acceptées</p>
              <p className="text-2xl font-semibold text-green-600">
                {applications.filter(app => app.statut === 'Accepté').length}
              </p>
            </div>
          </div>
        </div>
        
        {/* Candidatures refusées */}
        <div className="bg-white rounded-lg shadow p-6 hover:shadow-md transition-shadow">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-red-100 text-red-600 mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Refusées</p>
              <p className="text-2xl font-semibold text-red-600">
                {applications.filter(app => app.statut === 'Refusé').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des candidatures */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        {filteredApplications.length === 0 ? (
          <div className="text-center py-12">
            <Briefcase className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune candidature</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || filterStatus !== 'all' 
                ? 'Aucune candidature ne correspond à vos critères de recherche.'
                : 'Vous n\'avez pas encore postulé à des offres.'}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-200">
            {filteredApplications.map((application) => (
              <li key={application.id}>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-primary-600 truncate">
                      {application.offre.titre}
                    </p>
                    <div className="ml-2 flex-shrink-0 flex">
                      <p className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(application.statut)}`}>
                        {application.statut}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-500">
                        <Building2 className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                        {application.offre.entreprise}
                      </p>
                      <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                        <MapPin className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                        {application.offre.ville}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      <Calendar className="flex-shrink-0 mr-1.5 h-5 w-5 text-gray-400" />
                      <p>
                        Postulé le <time dateTime={application.datePostulation}>
                          {new Date(application.datePostulation).toLocaleDateString('fr-FR')}
                        </time>
                      </p>
                    </div>
                  </div>

                  {application.commentaire && (
                    <div className={`mt-3 p-3 rounded-md ${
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

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex space-x-3">
                      <button 
                        onClick={() => fetchOfferDetails(application)}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-primary-700 bg-primary-100 hover:bg-primary-200"
                      >
                        <Eye className="h-4 w-4 mr-1" />
                        Voir les détails
                      </button>
                      <button
                        onClick={async (e) => {
                          e.preventDefault();
                          try {
                            const response = await axios.get(`/api/candidature/cv/${application.id}`, {
                              responseType: 'blob',
                              headers: {
                                'Accept': 'application/octet-stream'
                              }
                            });
                            
                            // Créer une URL pour le blob
                            const url = window.URL.createObjectURL(new Blob([response.data]));
                            const link = document.createElement('a');
                            
                            // Extraire le nom du fichier à partir du chemin ou utiliser un nom par défaut
                            const fileName = application.cvPath 
                              ? application.cvPath.split('\\').pop() 
                              : `CV_${application.offre.titre.replace(/\s+/g, '_')}.pdf`;
                            
                            link.href = url;
                            link.setAttribute('download', fileName);
                            document.body.appendChild(link);
                            link.click();
                            
                            // Nettoyage
                            link.parentNode.removeChild(link);
                            window.URL.revokeObjectURL(url);
                          } catch (error) {
                            console.error('Erreur lors du téléchargement du CV:', error);
                            alert('Erreur lors du téléchargement du CV. Veuillez réessayer.');
                          }
                        }}
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Télécharger le CV
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Message de résumé */}
      {applications.length > 0 && (
        <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <Briefcase className="h-5 w-5 text-blue-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-blue-700">
                {applications.filter(app => app.statut === 'En attente').length > 0 ? (
                  `Vous avez ${applications.filter(app => app.statut === 'En attente').length} candidature${applications.filter(app => app.statut === 'En attente').length > 1 ? 's' : ''} en attente de réponse.`
                ) : (
                  'Toutes vos candidatures ont reçu une réponse.'
                )}
              </p>
              <p className="mt-1 text-sm text-blue-600">
                Les entreprises répondent généralement sous 7 jours ouvrables.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Modal de détails de l'offre */}
      {isModalOpen && offerDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-2xl font-bold text-gray-900">{offerDetails.title}</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <Building2 className="h-5 w-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Entreprise</p>
                      <p className="font-medium">{offerDetails.entreprise}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Lieu</p>
                      <p className="font-medium">{offerDetails.ville}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <ClockIcon className="h-5 w-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Durée</p>
                      <p className="font-medium">{offerDetails.duree}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <DollarSign className="h-5 w-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Rémunération</p>
                      <p className="font-medium">{offerDetails.remuneration}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <CalendarIcon className="h-5 w-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Date de début</p>
                      <p className="font-medium">{offerDetails.dateDebut}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <FileText className="h-5 w-5 text-gray-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-500">Type de stage</p>
                      <p className="font-medium">{offerDetails.typeStage}</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <h3 className="font-medium text-gray-900 mb-2">Description du poste</h3>
                  <p className="text-gray-700 whitespace-pre-line">{offerDetails.description}</p>
                </div>
                
                <div className="pt-4 border-t">
                  <h3 className="font-medium text-gray-900 mb-2">Compétences requises</h3>
                  <p className="text-gray-700 whitespace-pre-line">{offerDetails.competences}</p>
                </div>
                
                <div className="pt-4 border-t">
                  <h3 className="font-medium text-gray-900 mb-2">Contact</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-gray-500" />
                      <span className="text-gray-700">{offerDetails.entreprise}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4 text-gray-500" />
                      <a href={`mailto:${offerDetails.emailContact}`} className="text-blue-600 hover:underline">
                        {offerDetails.emailContact}
                      </a>
                    </div>
                    {offerDetails.telephone && (
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-gray-500" />
                        <a href={`tel:${offerDetails.telephone}`} className="text-blue-600 hover:underline">
                          {offerDetails.telephone}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyApplications;
