import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, Building2, Mail, Phone, Briefcase, Eye, Trash2 } from 'lucide-react'

const EnterprisesManagement = () => {
  const [enterprises, setEnterprises] = useState([])
  const [filteredEnterprises, setFilteredEnterprises] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEnterprises()
  }, [])

  useEffect(() => {
    filterEnterprises()
  }, [searchTerm, enterprises])

  const fetchEnterprises = async () => {
    try {
      // Replace with actual API call
      // const response = await axios.get('/api/admin/entreprises')
      // setEnterprises(response.data)
      
      // Mock data
      const mockEnterprises = [
        {
          id: 1,
          nomEntreprise: 'TechCorp',
          secteurActivite: 'Technologie',
          contact: {
            nom: 'Alami',
            prenom: 'Hassan',
            email: 'contact@techcorp.com',
            telephone: '+212 5XX XXX XXX'
          },
          nombreOffres: 5,
          nombreStagesActifs: 3,
          dateInscription: '2024-01-05'
        },
        {
          id: 2,
          nomEntreprise: 'DesignHub',
          secteurActivite: 'Design & Créativité',
          contact: {
            nom: 'Bennani',
            prenom: 'Salma',
            email: 'contact@designhub.com',
            telephone: '+212 5XX XXX XXX'
          },
          nombreOffres: 3,
          nombreStagesActifs: 2,
          dateInscription: '2024-01-08'
        },
        {
          id: 3,
          nomEntreprise: 'DataSolutions',
          secteurActivite: 'Data & Analytics',
          contact: {
            nom: 'Tazi',
            prenom: 'Omar',
            email: 'contact@datasolutions.com',
            telephone: '+212 5XX XXX XXX'
          },
          nombreOffres: 4,
          nombreStagesActifs: 2,
          dateInscription: '2024-01-03'
        },
        {
          id: 4,
          nomEntreprise: 'MarketPro',
          secteurActivite: 'Marketing Digital',
          contact: {
            nom: 'El Amrani',
            prenom: 'Fatima',
            email: 'contact@marketpro.com',
            telephone: '+212 5XX XXX XXX'
          },
          nombreOffres: 2,
          nombreStagesActifs: 1,
          dateInscription: '2024-01-12'
        },
        {
          id: 5,
          nomEntreprise: 'BuildCo',
          secteurActivite: 'Construction & BTP',
          contact: {
            nom: 'Idrissi',
            prenom: 'Karim',
            email: 'contact@buildco.com',
            telephone: '+212 5XX XXX XXX'
          },
          nombreOffres: 3,
          nombreStagesActifs: 1,
          dateInscription: '2023-12-15'
        }
      ]
      setEnterprises(mockEnterprises)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching enterprises:', error)
      setLoading(false)
    }
  }

  const filterEnterprises = () => {
    if (!searchTerm) {
      setFilteredEnterprises(enterprises)
      return
    }
    
    const filtered = enterprises.filter(enterprise =>
      enterprise.nomEntreprise.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enterprise.secteurActivite.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enterprise.contact.email.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredEnterprises(filtered)
  }

  const handleDelete = async (enterpriseId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette entreprise? Toutes ses offres seront également supprimées.')) {
      return
    }

    try {
      // await axios.delete(`/api/admin/entreprises/${enterpriseId}`)
      setEnterprises(enterprises.filter(ent => ent.id !== enterpriseId))
    } catch (error) {
      console.error('Error deleting enterprise:', error)
      alert('Erreur lors de la suppression')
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
        <h1 className="text-3xl font-bold text-gray-900">Gestion des entreprises</h1>
        <p className="text-gray-500 mt-1">Supervisez toutes les entreprises inscrites</p>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher par nom, secteur ou email..."
            className="input-field pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Total entreprises</p>
          <p className="text-3xl font-bold text-gray-900">{enterprises.length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Total offres</p>
          <p className="text-3xl font-bold text-blue-600">
            {enterprises.reduce((sum, e) => sum + e.nombreOffres, 0)}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Stages actifs</p>
          <p className="text-3xl font-bold text-green-600">
            {enterprises.reduce((sum, e) => sum + e.nombreStagesActifs, 0)}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Moyenne offres/entreprise</p>
          <p className="text-3xl font-bold text-purple-600">
            {Math.round(enterprises.reduce((sum, e) => sum + e.nombreOffres, 0) / enterprises.length)}
          </p>
        </div>
      </div>

      {/* Enterprises list */}
      {filteredEnterprises.length === 0 ? (
        <div className="card text-center py-12">
          <Building2 className="h-16 w-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">Aucune entreprise trouvée</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEnterprises.map((enterprise) => (
            <div key={enterprise.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="h-16 w-16 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Building2 className="h-8 w-8 text-purple-600" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-1">
                          {enterprise.nomEntreprise}
                        </h3>
                        <p className="text-sm text-gray-600">{enterprise.secteurActivite}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 mb-2">Contact</p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <Mail className="h-4 w-4 text-gray-400" />
                            <span>{enterprise.contact.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <Phone className="h-4 w-4 text-gray-400" />
                            <span>{enterprise.contact.telephone}</span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs text-gray-500 mb-2">Responsable</p>
                        <p className="text-sm font-medium text-gray-900">
                          {enterprise.contact.prenom} {enterprise.contact.nom}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                      <div>
                        <p className="text-xs text-gray-500">Offres publiées</p>
                        <p className="text-lg font-semibold text-gray-900">{enterprise.nombreOffres}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Stages actifs</p>
                        <p className="text-lg font-semibold text-green-600">{enterprise.nombreStagesActifs}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Inscrit le</p>
                        <p className="text-sm text-gray-700">
                          {new Date(enterprise.dateInscription).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <button 
                    className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    title="Voir les détails"
                  >
                    <Eye className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => handleDelete(enterprise.id)}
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

export default EnterprisesManagement
