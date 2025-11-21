import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, Filter, Eye, Trash2, MapPin, Calendar, Building2, Briefcase } from 'lucide-react'

const OffersManagement = () => {
  const [offers, setOffers] = useState([])
  const [filteredOffers, setFilteredOffers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterFiliere, setFilterFiliere] = useState('all')
  const [loading, setLoading] = useState(true)

  const filieres = ['Informatique', 'Genie Civil', 'Genie Electrique', 'Management', 'Finance', 'Marketing', 'Design']

  useEffect(() => {
    fetchOffers()
  }, [])

  useEffect(() => {
    filterOffers()
  }, [searchTerm, filterFiliere, offers])

  const fetchOffers = async () => {
    try {
      const response = await axios.get('/api/admin/offres')

      const mapped = response.data.map((o) => ({
        id: o.id,
        titre: o.titre,
        description: o.description,
        entreprise: { nom: o.entrepriseNom },
        filiere: o.filiere,
        duree: o.duree,
        dateDebut: o.dateDebut,
        ville: o.ville,
        nombreCandidatures: o.nombreCandidatures,
        statut: o.statut,
        dateCreation: o.dateCreation
      }))

      setOffers(mapped)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching offers:', error)
      setLoading(false)
    }
  }

  const filterOffers = () => {
    let filtered = offers

    if (filterFiliere !== 'all') {
      filtered = filtered.filter(offer => offer.filiere === filterFiliere)
    }

    if (searchTerm) {
      filtered = filtered.filter(offer =>
        offer.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.entreprise.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.ville.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredOffers(filtered)
  }

  const handleDelete = async (offerId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette offre?')) {
      return
    }

    try {
      await axios.delete(`/api/admin/offres/${offerId}`)
      setOffers(offers.filter(offer => offer.id !== offerId))
    } catch (error) {
      console.error('Error deleting offer:', error)
      alert('Erreur lors de la suppression')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Actif':
        return 'bg-green-100 text-green-700'
      case 'Expiré':
        return 'bg-red-100 text-red-700'
      case 'Brouillon':
        return 'bg-yellow-100 text-yellow-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestion des offres</h1>
        <p className="text-gray-500 mt-1">Supervisez toutes les offres de stage</p>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par titre, entreprise ou ville..."
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              className="input-field pl-10"
              value={filterFiliere}
              onChange={(e) => setFilterFiliere(e.target.value)}
            >
              <option value="all">Toutes les filières</option>
              {filieres.map(filiere => (
                <option key={filiere} value={filiere}>{filiere}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Total</p>
          <p className="text-3xl font-bold text-gray-900">{offers.length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Actives</p>
          <p className="text-3xl font-bold text-green-600">
            {offers.filter(o => o.statut === 'Actif').length}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Total candidatures</p>
          <p className="text-3xl font-bold text-blue-600">
            {offers.reduce((sum, o) => sum + o.nombreCandidatures, 0)}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Moyenne candidatures</p>
          <p className="text-3xl font-bold text-purple-600">
            {Math.round(offers.reduce((sum, o) => sum + o.nombreCandidatures, 0) / offers.length)}
          </p>
        </div>
      </div>

      {/* Offers grid */}
      {filteredOffers.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">Aucune offre trouvée</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredOffers.map((offer) => (
            <div key={offer.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{offer.titre}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">{offer.entreprise.nom}</span>
                  </div>
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">
                    {offer.filiere}
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(offer.statut)}`}>
                  {offer.statut}
                </span>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{offer.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{offer.ville}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Briefcase className="h-4 w-4" />
                  <span>Durée: {offer.duree}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  <span>Début: {new Date(offer.dateDebut).toLocaleDateString('fr-FR')}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t">
                <div className="text-sm">
                  <span className="font-semibold text-gray-900">{offer.nombreCandidatures}</span>
                  <span className="text-gray-600"> candidature{offer.nombreCandidatures > 1 ? 's' : ''}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button 
                    className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    title="Voir les détails"
                  >
                    <Eye className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => handleDelete(offer.id)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t">
                <p className="text-xs text-gray-500">
                  Créée le {new Date(offer.dateCreation).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default OffersManagement
