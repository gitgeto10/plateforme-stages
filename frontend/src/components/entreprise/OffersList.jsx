import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { Plus, Search, Edit, Trash2, Eye, Calendar, MapPin, Clock } from 'lucide-react'

const OffersList = () => {
  const [offers, setOffers] = useState([])
  const [filteredOffers, setFilteredOffers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchOffers()
  }, [])

  useEffect(() => {
    filterOffers()
  }, [searchTerm, offers])

  const fetchOffers = async () => {
    try {
      // Replace with actual API call
      // const response = await axios.get('/api/entreprise/offres')
      // setOffers(response.data)
      
      // Mock data
      const mockOffers = [
        {
          id: 1,
          titre: 'Développeur Full Stack',
          description: 'Développement d\'applications web avec React et Node.js',
          filiere: 'Informatique',
          duree: '3 mois',
          dateDebut: '2024-06-01',
          ville: 'Casablanca',
          nombreCandidatures: 12,
          statut: 'Publié'
        },
        {
          id: 2,
          titre: 'Designer UI/UX',
          description: 'Conception d\'interfaces utilisateur modernes',
          filiere: 'Design',
          duree: '4 mois',
          dateDebut: '2024-07-01',
          ville: 'Rabat',
          nombreCandidatures: 8,
          statut: 'Publié'
        },
        {
          id: 3,
          titre: 'Data Analyst',
          description: 'Analyse de données et création de rapports',
          filiere: 'Informatique',
          duree: '6 mois',
          dateDebut: '2024-05-15',
          ville: 'Marrakech',
          nombreCandidatures: 15,
          statut: 'Publié'
        }
      ]
      setOffers(mockOffers)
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
    
    const filtered = offers.filter(offer =>
      offer.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.filiere.toLowerCase().includes(searchTerm.toLowerCase()) ||
      offer.ville.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredOffers(filtered)
  }

  const handleDelete = async (offerId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette offre?')) {
      return
    }

    try {
      // await axios.delete(`/api/entreprise/offres/${offerId}`)
      setOffers(offers.filter(offer => offer.id !== offerId))
    } catch (error) {
      console.error('Error deleting offer:', error)
      alert('Erreur lors de la suppression de l\'offre')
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
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mes offres de stage</h1>
          <p className="text-gray-500 mt-1">Gérez vos offres publiées</p>
        </div>
        <Link to="/entreprise/offres/nouvelle" className="btn-primary flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Nouvelle offre
        </Link>
      </div>

      {/* Search bar */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher par titre, filière ou ville..."
            className="input-field pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Offers grid */}
      {filteredOffers.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">Aucune offre trouvée</p>
          <Link to="/entreprise/offres/nouvelle" className="btn-primary mt-4 inline-flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Créer ma première offre
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredOffers.map((offer) => (
            <div key={offer.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{offer.titre}</h3>
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full">
                    {offer.filiere}
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  offer.statut === 'Publié' 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-700'
                }`}>
                  {offer.statut}
                </span>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2">{offer.description}</p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{offer.ville}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="h-4 w-4" />
                  <span>{offer.duree}</span>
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
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Modifier"
                  >
                    <Edit className="h-5 w-5" />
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
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default OffersList
