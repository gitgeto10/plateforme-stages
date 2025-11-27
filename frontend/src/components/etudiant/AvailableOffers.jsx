import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../../context/AuthContext'
import { Search, Filter, MapPin, Clock, Calendar, Briefcase, X, Upload, AlertCircle, CheckCircle } from 'lucide-react'

const AvailableOffers = () => {
  const { user } = useAuth()
  const [offers, setOffers] = useState([])
  const [filteredOffers, setFilteredOffers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFiliere, setSelectedFiliere] = useState('')
  const [selectedOffer, setSelectedOffer] = useState(null)
  const [showApplicationModal, setShowApplicationModal] = useState(false)
  const [applicationData, setApplicationData] = useState({
    message: '',
    cv: null
  })
  const [submitLoading, setSubmitLoading] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [loading, setLoading] = useState(true)

  const filieres = ['Informatique', 'Genie Civil', 'Genie Electrique', 'Management', 'Finance', 'Marketing', 'Design']

  useEffect(() => {
    fetchOffers()
  }, [])

  useEffect(() => {
    filterOffers()
  }, [searchTerm, selectedFiliere, offers])

  const fetchOffers = async () => {
    try {
      // Replace with actual API call
      // const response = await axios.get('/api/etudiant/offres')
      // setOffers(response.data)
      
      // Mock data
      const mockOffers = [
        {
          id: 1,
          titre: 'Développeur Full Stack',
          description: 'Développement d\'applications web avec React et Node.js. Participation à tous les aspects du développement logiciel.',
          entreprise: { nom: 'TechCorp', secteur: 'Technologie' },
          filiere: 'Informatique',
          competences: 'React, Node.js, MongoDB, Git',
          duree: '3 mois',
          dateDebut: '2024-06-01',
          ville: 'Casablanca',
          remuneration: '2000 MAD/mois',
          typeStage: 'Stage obligatoire'
        },
        {
          id: 2,
          titre: 'Designer UI/UX',
          description: 'Conception d\'interfaces utilisateur modernes et création de wireframes et prototypes.',
          entreprise: { nom: 'DesignHub', secteur: 'Design' },
          filiere: 'Design',
          competences: 'Figma, Adobe XD, Prototyping, User Research',
          duree: '4 mois',
          dateDebut: '2024-07-01',
          ville: 'Rabat',
          remuneration: '1800 MAD/mois',
          typeStage: 'Stage optionnel'
        },
        {
          id: 3,
          titre: 'Data Analyst',
          description: 'Analyse de données et création de rapports. Utilisation d\'outils d\'analyse et de visualisation.',
          entreprise: { nom: 'DataSolutions', secteur: 'Technologie' },
          filiere: 'Informatique',
          competences: 'Python, SQL, Power BI, Excel',
          duree: '6 mois',
          dateDebut: '2024-05-15',
          ville: 'Marrakech',
          remuneration: '2500 MAD/mois',
          typeStage: 'PFE'
        },
        {
          id: 4,
          titre: 'Assistant Marketing Digital',
          description: 'Gestion des réseaux sociaux et création de contenu. Analyse des performances marketing.',
          entreprise: { nom: 'MarketPro', secteur: 'Marketing' },
          filiere: 'Marketing',
          competences: 'Social Media, Content Creation, Analytics, SEO',
          duree: '3 mois',
          dateDebut: '2024-06-15',
          ville: 'Casablanca',
          remuneration: '1500 MAD/mois',
          typeStage: 'Stage obligatoire'
        },
        {
          id: 5,
          titre: 'Ingénieur Génie Civil',
          description: 'Participation à la conception et au suivi de projets de construction.',
          entreprise: { nom: 'BuildCo', secteur: 'Construction' },
          filiere: 'Genie Civil',
          competences: 'AutoCAD, Revit, Calcul de structures',
          duree: '5 mois',
          dateDebut: '2024-07-01',
          ville: 'Tanger',
          remuneration: '2200 MAD/mois',
          typeStage: 'Stage obligatoire'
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
    let filtered = offers

    if (selectedFiliere) {
      filtered = filtered.filter(offer => offer.filiere === selectedFiliere)
    }

    if (searchTerm) {
      filtered = filtered.filter(offer =>
        offer.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.entreprise.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.ville.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredOffers(filtered)
  }

  const handleApply = (offer) => {
    setSelectedOffer(offer)
    setShowApplicationModal(true)
    setSubmitSuccess(false)
    setSubmitError('')
    setApplicationData({ message: '', cv: null })
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.type !== 'application/pdf') {
        setSubmitError('Le CV doit être au format PDF')
        return
      }
      if (file.size > 5 * 1024 * 1024) {
        setSubmitError('Le fichier ne doit pas dépasser 5 MB')
        return
      }
      setApplicationData({ ...applicationData, cv: file })
      setSubmitError('')
    }
  }

  const handleSubmitApplication = async (e) => {
    e.preventDefault()
    
    if (!applicationData.cv) {
      setSubmitError('Veuillez joindre votre CV')
      return
    }

    if (!applicationData.message.trim()) {
      setSubmitError('Veuillez ajouter une lettre de motivation')
      return
    }

    setSubmitLoading(true)
    setSubmitError('')

    try {
      const formData = new FormData()
      formData.append('message', applicationData.message)
      formData.append('offerId', selectedOffer.id)
      formData.append('accountId', user.accountId)
      formData.append('cvFile', applicationData.cv)

      try {
        await axios.post('/api/candidature/postuler', formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })
        
        setSubmitSuccess(true)
        setTimeout(() => {
          setShowApplicationModal(false)
          setSubmitSuccess(false)
          // Rafraîchir la liste des offres
          fetchOffers()
        }, 2000)
      } catch (error) {
        console.error('Erreur lors de la soumission de la candidature:', error)
        setSubmitError(error.response?.data || 'Erreur lors de la soumission de la candidature')
      }
    } catch (error) {
      console.error('Error submitting application:', error)
      setSubmitError(error.response?.data?.message || 'Erreur lors de l\'envoi de la candidature')
    } finally {
      setSubmitLoading(false)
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
        <h1 className="text-3xl font-bold text-gray-900">Offres de stage disponibles</h1>
        <p className="text-gray-500 mt-1">Trouvez le stage parfait pour votre formation</p>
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
              value={selectedFiliere}
              onChange={(e) => setSelectedFiliere(e.target.value)}
            >
              <option value="">Toutes les filières</option>
              {filieres.map(filiere => (
                <option key={filiere} value={filiere}>{filiere}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {filteredOffers.length} offre{filteredOffers.length > 1 ? 's' : ''} trouvée{filteredOffers.length > 1 ? 's' : ''}
        </p>
        {(selectedFiliere || searchTerm) && (
          <button
            onClick={() => {
              setSelectedFiliere('')
              setSearchTerm('')
            }}
            className="text-sm text-primary-600 hover:text-primary-700"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>

      {/* Offers grid */}
      {filteredOffers.length === 0 ? (
        <div className="card text-center py-12">
          <Briefcase className="h-16 w-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500">Aucune offre ne correspond à vos critères</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredOffers.map((offer) => (
            <div key={offer.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{offer.titre}</h3>
                  <p className="text-sm font-medium text-primary-600 mb-1">{offer.entreprise.nom}</p>
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs rounded-full">
                    {offer.filiere}
                  </span>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{offer.description}</p>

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
                {offer.remuneration && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Briefcase className="h-4 w-4" />
                    <span>{offer.remuneration}</span>
                  </div>
                )}
              </div>

              {offer.competences && (
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-2">Compétences:</p>
                  <p className="text-xs text-gray-700">{offer.competences}</p>
                </div>
              )}

              <button
                onClick={() => handleApply(offer)}
                className="w-full btn-primary"
              >
                Postuler
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Application Modal */}
      {showApplicationModal && selectedOffer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Postuler à cette offre</h2>
                  <p className="text-gray-600 mt-1">{selectedOffer.titre} - {selectedOffer.entreprise.nom}</p>
                </div>
                <button
                  onClick={() => setShowApplicationModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {submitSuccess && (
                <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm">Candidature envoyée avec succès!</span>
                </div>
              )}

              {submitError && (
                <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  <span className="text-sm">{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmitApplication} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lettre de motivation *
                  </label>
                  <textarea
                    rows={6}
                    required
                    className="input-field"
                    placeholder="Expliquez pourquoi vous êtes intéressé par cette offre et ce que vous pouvez apporter à l'entreprise..."
                    value={applicationData.message}
                    onChange={(e) => setApplicationData({ ...applicationData, message: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CV (PDF uniquement, max 5 MB) *
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="hidden"
                      id="cv-upload"
                    />
                    <label htmlFor="cv-upload" className="cursor-pointer">
                      <Upload className="h-12 w-12 mx-auto text-gray-400 mb-2" />
                      {applicationData.cv ? (
                        <p className="text-sm text-gray-700 font-medium">{applicationData.cv.name}</p>
                      ) : (
                        <>
                          <p className="text-sm text-gray-600 mb-1">Cliquez pour télécharger votre CV</p>
                          <p className="text-xs text-gray-500">Format PDF uniquement</p>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t">
                  <button
                    type="submit"
                    disabled={submitLoading || submitSuccess}
                    className="flex-1 btn-primary"
                  >
                    {submitLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></div>
                      </>
                    ) : (
                      'Envoyer ma candidature'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowApplicationModal(false)}
                    className="flex-1 btn-secondary"
                    disabled={submitLoading}
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AvailableOffers
