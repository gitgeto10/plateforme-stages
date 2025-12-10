import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { Plus, Search, Edit, Trash2, Eye, Calendar, MapPin, Clock, Briefcase, Users, Building2, AlertCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const OffersList = () => {
  const [offers, setOffers] = useState([])
  const [filteredOffers, setFilteredOffers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { user } = useAuth()

  useEffect(() => {
    if (!user) {
      setOffers([])
      setFilteredOffers([])
      setLoading(false)
      return
    }
    fetchOffers()
  }, [user])

  useEffect(() => {
    filterOffers()
  }, [searchTerm, offers])

  const fetchOffers = async () => {
    try {
      // Récupérer les offres de l'entreprise
      const offersResponse = await axios.get(`http://localhost:8080/api/offers/creator/${user.accountId}`, {
        withCredentials: true
      })
      const apiOffers = offersResponse.data || []

      // Récupérer toutes les candidatures de l'entreprise
      const candidaturesResponse = await axios.get(`http://localhost:8080/api/candidature/entreprise/${user.accountId}`, {
        withCredentials: true
      })
      const candidatures = candidaturesResponse.data || []

      // Créer un map pour compter les candidatures par offre
      const candidaturesParOffre = {}
      candidatures.forEach(candidature => {
        const offerId = candidature.offerId || candidature.offer?.id_off
        if (offerId) {
          candidaturesParOffre[offerId] = (candidaturesParOffre[offerId] || 0) + 1
        }
      })

      // Mapper les offres avec le nombre de candidatures
      const mapped = apiOffers.map(o => ({
        id: o.id_off,
        titre: o.titre || o.domain?.name || 'Offre sans titre',
        description: o.description || 'Aucune description',
        filiere: o.filiere || o.domain?.name || 'N/A',
        duree: o.duree || 'Non précisée',
        dateDebut: o.dateOff || null,
        dateFin: o.dateEnd || null,
        ville: o.ville || 'Non précisée',
        nombreCandidatures: candidaturesParOffre[o.id_off] || 0,
        statut: o.etat === 'publie' || o.etat === 'en_attente' ? 'Publié' : 'Brouillon'
      }))

      setOffers(mapped)
      setFilteredOffers(mapped)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching offers:', error)
      setLoading(false)
    }
  }

  const filterOffers = () => {
    if (!searchTerm) {
      setFilteredOffers(offers)
      return
    }

    const lower = searchTerm.toLowerCase()
    const filtered = offers.filter(offer =>
      (offer.titre || '').toLowerCase().includes(lower) ||
      (offer.filiere || '').toLowerCase().includes(lower) ||
      (offer.ville || '').toLowerCase().includes(lower)
    )
    setFilteredOffers(filtered)
  }

  const handleDelete = async (offerId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette offre? Toutes les candidatures associées seront également supprimées.')) {
      return
    }

    try {
      await axios.delete(`http://localhost:8080/api/offers/${offerId}`, {
        withCredentials: true
      })
      setOffers(offers.filter(offer => offer.id !== offerId))
      // Afficher un message de succès
      alert('Offre supprimée avec succès')
    } catch (error) {
      console.error('Error deleting offer:', error)
      alert('Erreur lors de la suppression de l\'offre')
    }
  }

  const handleView = (offerId) => {
    navigate(`/entreprise/offres/${offerId}`)
  }

  const handleEdit = (offerId) => {
    navigate(`/entreprise/offres/${offerId}/modifier`)
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Non précisée'
    try {
      return new Date(dateStr).toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      })
    } catch {
      return 'Date invalide'
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-600 font-medium mt-4">Chargement de vos offres...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* En-tête avec gradient */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 rounded-2xl p-8 shadow-2xl flex-1">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
              <Briefcase className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Mes offres de stage</h1>
              <p className="text-blue-100 text-lg">Gérez et suivez toutes vos offres publiées</p>
            </div>
          </div>
          {/* Statistiques rapides */}
          <div className="grid grid-cols-2 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-blue-100 text-xs font-medium mb-1">Total offres</p>
              <p className="text-3xl font-bold text-white">{offers.length}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <p className="text-blue-100 text-xs font-medium mb-1">Total candidatures</p>
              <p className="text-3xl font-bold text-white">
                {offers.reduce((sum, offer) => sum + offer.nombreCandidatures, 0)}
              </p>
            </div>
          </div>
        </div>
        <Link 
          to="/entreprise/offres/nouvelle" 
          className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-3 transform hover:scale-105"
        >
          <div className="bg-white/20 p-2 rounded-lg">
            <Plus className="h-6 w-6" />
          </div>
          Nouvelle offre
        </Link>
      </div>

      {/* Barre de recherche moderne */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
          <input
            type="text"
            placeholder="Rechercher par titre, filière ou ville..."
            className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Compteur de résultats */}
      <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-100">
        <p className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-blue-600" />
          <span className="text-blue-600 text-lg">{filteredOffers.length}</span> offre{filteredOffers.length > 1 ? 's' : ''} trouvée{filteredOffers.length > 1 ? 's' : ''}
          {filteredOffers.length !== offers.length && (
            <span className="text-gray-500 text-sm">sur {offers.length}</span>
          )}
        </p>
        {searchTerm && (
          <button
            onClick={() => setSearchTerm('')}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition-colors"
          >
            Réinitialiser la recherche
          </button>
        )}
      </div>

      {/* Grille des offres */}
      {filteredOffers.length === 0 ? (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg p-16 text-center border border-gray-200">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full mb-6 shadow-lg">
            <Briefcase className="h-12 w-12 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {searchTerm ? 'Aucune offre trouvée' : 'Aucune offre publiée'}
          </h3>
          <p className="text-gray-600 mb-6">
            {searchTerm 
              ? 'Aucune offre ne correspond à votre recherche. Essayez avec d\'autres mots-clés.'
              : 'Commencez par créer votre première offre de stage pour attirer des candidats.'}
          </p>
          {!searchTerm && (
            <Link 
              to="/entreprise/offres/nouvelle" 
              className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
            >
              <Plus className="h-5 w-5" />
              Créer ma première offre
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredOffers.map((offer) => (
            <div key={offer.id} className="group bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:border-blue-200 transition-all duration-300 overflow-hidden">
              <div className="p-6">
                {/* En-tête de la carte */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {offer.titre}
                    </h3>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold rounded-full shadow-lg">
                        {offer.filiere}
                      </span>
                    </div>
                  </div>
                  <span className={`ml-3 flex-shrink-0 px-4 py-2 rounded-full text-sm font-semibold border-2 ${
                    offer.statut === 'Publié'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-gray-50 text-gray-700 border-gray-200'
                  }`}>
                    {offer.statut}
                  </span>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {offer.description}
                </p>

                {/* Informations */}
                <div className="grid grid-cols-1 gap-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2.5 rounded-xl">
                    <MapPin className="h-4 w-4 text-blue-500 flex-shrink-0" />
                    <span className="font-medium truncate">{offer.ville}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2.5 rounded-xl">
                    <Clock className="h-4 w-4 text-purple-500 flex-shrink-0" />
                    <span className="font-medium">{offer.duree}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2.5 rounded-xl">
                    <Calendar className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                    <span className="font-medium truncate">
                      {formatDate(offer.dateDebut)}
                      {offer.dateFin && offer.dateFin !== offer.dateDebut && (
                        <> → {formatDate(offer.dateFin)}</>
                      )}
                    </span>
                  </div>
                </div>

                {/* Footer avec actions */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-gray-100">
                  <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border ${
                    offer.nombreCandidatures > 0
                      ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100'
                      : 'bg-gray-50 border-gray-200'
                  }`}>
                    <Users className={`h-4 w-4 ${offer.nombreCandidatures > 0 ? 'text-blue-600' : 'text-gray-400'}`} />
                    <span className="text-sm">
                      <span className={`font-bold ${offer.nombreCandidatures > 0 ? 'text-blue-600' : 'text-gray-500'}`}>
                        {offer.nombreCandidatures}
                      </span>
                      <span className="text-gray-600 ml-1">
                        candidature{offer.nombreCandidatures > 1 ? 's' : ''}
                      </span>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleView(offer.id)}
                      className="p-3 text-blue-600 hover:bg-blue-50 rounded-xl transition-all border-2 border-transparent hover:border-blue-200 transform hover:scale-110"
                      title="Voir les détails"
                    >
                      <Eye className="h-5 w-5" />
                    </button>

                    <button
                      onClick={() => handleEdit(offer.id)}
                      className="p-3 text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all border-2 border-transparent hover:border-indigo-200 transform hover:scale-110"
                      title="Modifier"
                    >
                      <Edit className="h-5 w-5" />
                    </button>

                    <button
                      onClick={() => handleDelete(offer.id)}
                      className="p-3 text-red-600 hover:bg-red-50 rounded-xl transition-all border-2 border-transparent hover:border-red-200 transform hover:scale-110"
                      title="Supprimer"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default OffersList