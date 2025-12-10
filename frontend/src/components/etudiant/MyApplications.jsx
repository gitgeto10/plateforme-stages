import React, { useState, useEffect } from 'react'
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
      setError('Impossible de charger les détails de l\'offre: données manquantes');
      return;
    }
    
    try {
      setLoadingDetails(true);
      const offerId = application.offerId;
      if (!offerId) throw new Error('ID de l\'offre non disponible');
      
      const response = await axios.get(`/api/offers/${offerId}`);
      const offerData = response.data;
      
      setOfferDetails({
        id: offerData.id_off,
        title: offerData.titre || 'Sans titre',
        description: offerData.description || 'Aucune description disponible',
        entreprise: offerData.creator?.name || 'Entreprise non spécifiée',
        ville: offerData.ville || 'Ville non spécifiée',
        duree: offerData.duree || 'Durée non spécifiée',
        dateDebut: offerData.dateOff ? new Date(offerData.dateOff).toLocaleDateString('fr-FR') : 'Non spécifiée',
        competences: offerData.competences || 'Non spécifiées',
        typeStage: offerData.typeStage || 'Type non spécifié',
        remuneration: offerData.remuneration || 'Non spécifiée',
        emailContact: offerData.creator?.email || 'Non disponible',
        telephone: offerData.creator?.telephone || 'Non disponible'
      });
      
      setIsModalOpen(true);
    } catch (error) {
      console.error('Erreur:', error);
      if (application) {
        setOfferDetails({
          id: application.offerId,
          title: application.offerTitle || 'Sans titre',
          description: application.description || 'Aucune description disponible',
          entreprise: application.entreprise || 'Entreprise non spécifiée',
          ville: application.offre?.ville || 'Ville non spécifiée',
          duree: application.offre?.duree || 'Durée non spécifiée',
        });
        setIsModalOpen(true);
      }
    } finally {
      setLoadingDetails(false);
    }
  }

  const fetchApplications = async () => {
    try {
      setLoading(true)
      setError(null)
      
      if (!user) throw new Error("Veuillez vous connecter")
      
      const accountId = user?.accountId || user?.id_acc
      if (!accountId) throw new Error("ID de compte non disponible")
      
      const response = await axios.get(`/api/candidature/mes/${accountId}`)
      
      const formattedApplications = response.data.map(app => {
        let statut = app.validate === null ? 'En attente' : 
                     app.validate === true ? 'Accepté' : 'Refusé';
        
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
          },
          datePostulation: app.createdAt || new Date().toISOString(),
          statut: statut,
          message: app.message || 'Aucun message',
          cvPath: app.cvPath,
          validate: app.validate,
          offerId: app.offerId,
          entreprise: app.entreprise,
        };
      });
      
      setApplications(formattedApplications)
      setLoading(false)
    } catch (error) {
      console.error('Erreur:', error)
      setError('Erreur lors du chargement des candidatures')
      setLoading(false)
    }
  }

  const filterApplications = () => {
    let filtered = applications
    if (filterStatus !== 'all') filtered = filtered.filter(app => app.statut === filterStatus)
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
      case 'En attente': return 'bg-amber-50 text-amber-700 border-amber-200'
      case 'Accepté': return 'bg-emerald-50 text-emerald-700 border-emerald-200'
      case 'Refusé': return 'bg-rose-50 text-rose-700 border-rose-200'
      default: return 'bg-gray-50 text-gray-700 border-gray-200'
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 space-y-4">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-600 font-medium">Chargement de vos candidatures...</p>
      </div>
    )
  }
  
  if (error) {
    return (
      <div className="bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 p-6 rounded-r-lg">
        <div className="flex items-start">
          <AlertCircle className="h-6 w-6 text-red-600 mt-0.5" />
          <div className="ml-4">
            <p className="text-sm font-medium text-red-800">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* En-tête avec gradient */}
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700 rounded-2xl p-8 shadow-xl">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-white mb-3">Mes Candidatures</h1>
          <p className="text-indigo-100 text-lg">Suivez et gérez l'ensemble de vos candidatures</p>
        </div>
      </div>

      {/* Filtres avec design moderne */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
            <input
              type="text"
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              placeholder="Rechercher une candidature..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="relative group">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-indigo-600 transition-colors" />
            <select
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all appearance-none cursor-pointer"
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

      {/* Statistiques avec cartes colorées */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium mb-1">Total</p>
              <p className="text-4xl font-bold">{applications.length}</p>
            </div>
            <div className="bg-white/20 p-4 rounded-xl">
              <Briefcase className="h-8 w-8" />
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-amber-100 text-sm font-medium mb-1">En attente</p>
              <p className="text-4xl font-bold">
                {applications.filter(app => app.statut === 'En attente').length}
              </p>
            </div>
            <div className="bg-white/20 p-4 rounded-xl">
              <Clock className="h-8 w-8" />
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-emerald-100 text-sm font-medium mb-1">Acceptées</p>
              <p className="text-4xl font-bold">
                {applications.filter(app => app.statut === 'Accepté').length}
              </p>
            </div>
            <div className="bg-white/20 p-4 rounded-xl">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-rose-100 text-sm font-medium mb-1">Refusées</p>
              <p className="text-4xl font-bold">
                {applications.filter(app => app.statut === 'Refusé').length}
              </p>
            </div>
            <div className="bg-white/20 p-4 rounded-xl">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Liste des candidatures */}
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden border border-gray-100">
        {filteredApplications.length === 0 ? (
          <div className="text-center py-16 px-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-6">
              <Briefcase className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucune candidature</h3>
            <p className="text-gray-500">
              {searchTerm || filterStatus !== 'all' 
                ? 'Aucune candidature ne correspond à vos critères.'
                : 'Vous n\'avez pas encore postulé.'}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {filteredApplications.map((application) => (
              <li key={application.id} className="hover:bg-gray-50 transition-colors">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {application.offre.titre}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center text-sm text-gray-600">
                          <Building2 className="h-4 w-4 mr-1.5 text-gray-400" />
                          {application.offre.entreprise}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <MapPin className="h-4 w-4 mr-1.5 text-gray-400" />
                          {application.offre.ville}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-1.5 text-gray-400" />
                          {new Date(application.datePostulation).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                    </div>
                    <span className={`ml-4 px-4 py-2 rounded-full text-sm font-semibold border whitespace-nowrap ${getStatusColor(application.statut)}`}>
                      {application.statut}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => fetchOfferDetails(application)}
                      className="inline-flex items-center px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition-colors"
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Voir détails
                    </button>
                    <button
                      onClick={async () => {
                        try {
                          const response = await axios.get(`/api/candidature/cv/${application.id}`, {
                            responseType: 'blob',
                          });
                          const url = window.URL.createObjectURL(new Blob([response.data]));
                          const link = document.createElement('a');
                          link.href = url;
                          link.setAttribute('download', `CV_${application.offre.titre}.pdf`);
                          document.body.appendChild(link);
                          link.click();
                          link.remove();
                        } catch (error) {
                          console.error('Erreur:', error);
                        }
                      }}
                      className="inline-flex items-center px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-xl transition-colors"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Télécharger CV
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Modal améliorée */}
      {isModalOpen && offerDetails && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-6 rounded-t-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">{offerDetails.title}</h2>
                  <p className="text-indigo-100">{offerDetails.entreprise}</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-8 space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-indigo-600 p-2 rounded-lg">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">Localisation</span>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{offerDetails.ville}</p>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-xl">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="bg-purple-600 p-2 rounded-lg">
                      <ClockIcon className="h-5 w-5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-gray-600">Durée</span>
                  </div>
                  <p className="text-lg font-semibold text-gray-900">{offerDetails.duree}</p>
                </div>
              </div>
              
              <div className="prose max-w-none">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-700 leading-relaxed">{offerDetails.description}</p>
              </div>
              
              <div className="flex justify-end">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors"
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