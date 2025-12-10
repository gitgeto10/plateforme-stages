import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../../context/AuthContext'
import { Search, Filter, MapPin, Clock, Calendar, Briefcase, X, Upload, AlertCircle, CheckCircle, Building2, Coins } from 'lucide-react'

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
      if (!user?.accountId) {
        setLoading(false);
        return;
      }
      
      const response = await axios.get(`/api/offers/student/${user.accountId}/not-applied`);
      
      const formattedOffers = response.data.map(offer => ({
        id: offer.id_off,
        titre: offer.titre,
        description: offer.description,
        entreprise: { 
          nom: offer.creator?.name || 'Entreprise non spécifiée',
          secteur: offer.domain?.name || 'Non spécifié'
        },
        filiere: offer.filiere || 'Non spécifiée',
        competences: offer.competences || 'Non spécifiées',
        duree: offer.duree || 'Non spécifiée',
        dateDebut: offer.dateOff ? new Date(offer.dateOff).toISOString().split('T')[0] : 'Non spécifiée',
        ville: offer.ville || 'Non spécifiée',
        remuneration: offer.remuneration || 'Non spécifiée',
        typeStage: offer.typeStage || 'Non spécifié',
        nombrePlaces: offer.nombrePlaces || 1
      }));
      
      setOffers(formattedOffers);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  }

  const filterOffers = () => {
    let filtered = offers
    if (selectedFiliere) filtered = filtered.filter(offer => offer.filiere === selectedFiliere)
    if (searchTerm) {
      filtered = filtered.filter(offer =>
        offer.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.entreprise.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.ville.toLowerCase().includes(searchTerm.toLowerCase())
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

      await axios.post('/api/candidature/postuler', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      
      setSubmitSuccess(true)
      setTimeout(() => {
        setShowApplicationModal(false)
        setSubmitSuccess(false)
        fetchOffers()
      }, 2000)
    } catch (error) {
      console.error('Error:', error)
      setSubmitError(error.response?.data?.message || 'Erreur lors de l\'envoi')
    } finally {
      setSubmitLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-600 font-medium mt-4">Chargement des offres...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* En-tête avec gradient */}
      <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-2xl p-8 shadow-xl">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-white mb-3">Offres de Stage Disponibles</h1>
          <p className="text-blue-100 text-lg">Trouvez le stage parfait pour votre formation</p>
        </div>
      </div>

      {/* Filtres avec design moderne */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
            <input
              type="text"
              placeholder="Rechercher par titre, entreprise ou ville..."
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="relative group">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
            <select
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none cursor-pointer"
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

      {/* Compteur de résultats */}
      <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
        <p className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <Briefcase className="h-5 w-5 text-blue-600" />
          <span className="text-blue-600 text-lg">{filteredOffers.length}</span> offre{filteredOffers.length > 1 ? 's' : ''} trouvée{filteredOffers.length > 1 ? 's' : ''}
        </p>
        {(selectedFiliere || searchTerm) && (
          <button
            onClick={() => {
              setSelectedFiliere('')
              setSearchTerm('')
            }}
            className="text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline transition-colors"
          >
            Réinitialiser les filtres
          </button>
        )}
      </div>

      {/* Grille d'offres */}
      {filteredOffers.length === 0 ? (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-lg p-16 text-center border border-gray-200">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full mb-6">
            <Briefcase className="h-12 w-12 text-gray-400" />
          </div>
          <p className="text-xl font-semibold text-gray-700">Aucune offre ne correspond à vos critères</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredOffers.map((offer) => (
            <div key={offer.id} className="group bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-2xl hover:border-blue-200 transition-all duration-300 overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {offer.titre}
                    </h3>
                    <div className="flex items-center gap-2 mb-3">
                      <p className="text-sm font-semibold text-blue-600 flex items-center">
                        <Building2 className="h-4 w-4 mr-1.5" />
                        {offer.entreprise.nom}
                      </p>
                    </div>
                    <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-xs font-bold rounded-full shadow-lg">
                      {offer.filiere}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-6 line-clamp-3 leading-relaxed">
                  {offer.description}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2.5 rounded-xl">
                    <MapPin className="h-4 w-4 text-blue-500" />
                    <span className="font-medium">{offer.ville}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2.5 rounded-xl">
                    <Clock className="h-4 w-4 text-purple-500" />
                    <span className="font-medium">{offer.duree}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2.5 rounded-xl">
                    <Calendar className="h-4 w-4 text-emerald-500" />
                    <span className="font-medium">{new Date(offer.dateDebut).toLocaleDateString('fr-FR')}</span>
                  </div>
                  {offer.remuneration && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 px-3 py-2.5 rounded-xl">
                      <Coins className="h-4 w-4 text-amber-500" />
                      <span className="font-medium">{offer.remuneration}</span>
                    </div>
                  )}
                </div>

                {offer.competences && (
                  <div className="mb-6 bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100">
                    <p className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Compétences requises</p>
                    <p className="text-xs text-gray-600 leading-relaxed">{offer.competences}</p>
                  </div>
                )}

                <button
                  onClick={() => handleApply(offer)}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Postuler maintenant
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal de candidature avec design amélioré */}
      {showApplicationModal && selectedOffer && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6 rounded-t-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">Postuler à cette offre</h2>
                  <p className="text-blue-100">{selectedOffer.titre} - {selectedOffer.entreprise.nom}</p>
                </div>
                <button
                  onClick={() => setShowApplicationModal(false)}
                  className="text-white/80 hover:text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>

            <div className="p-8">
              {submitSuccess && (
                <div className="mb-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-2 border-emerald-200 text-emerald-800 px-6 py-4 rounded-xl flex items-center gap-3 shadow-lg">
                  <CheckCircle className="h-6 w-6 text-emerald-600" />
                  <span className="font-semibold">Candidature envoyée avec succès!</span>
                </div>
              )}

              {submitError && (
                <div className="mb-6 bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 text-red-800 px-6 py-4 rounded-xl flex items-center gap-3 shadow-lg">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                  <span className="font-semibold">{submitError}</span>
                </div>
              )}

              <form onSubmit={handleSubmitApplication} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-3">
                    Lettre de motivation *
                  </label>
                  <textarea
                    rows={8}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Expliquez pourquoi vous êtes intéressé par cette offre..."
                    value={applicationData.message}
                    onChange={(e) => setApplicationData({ ...applicationData, message: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-3">
                    CV (PDF uniquement, max 5 MB) *
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center bg-gradient-to-br from-gray-50 to-blue-50 hover:border-blue-400 transition-all">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileChange}
                      className="hidden"
                      id="cv-upload"
                    />
                    <label htmlFor="cv-upload" className="cursor-pointer">
                      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-4 shadow-lg">
                        <Upload className="h-8 w-8 text-white" />
                      </div>
                      {applicationData.cv ? (
                        <p className="text-sm font-bold text-gray-900">{applicationData.cv.name}</p>
                      ) : (
                        <>
                          <p className="text-sm font-semibold text-gray-700 mb-1">Cliquez pour télécharger votre CV</p>
                          <p className="text-xs text-gray-500">Format PDF uniquement</p>
                        </>
                      )}
                    </label>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-6 border-t-2 border-gray-100">
                  <button
                    type="submit"
                    disabled={submitLoading || submitSuccess}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg disabled:opacity-50"
                  >
                    {submitLoading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Envoi en cours...</span>
                      </div>
                    ) : (
                      'Envoyer ma candidature'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowApplicationModal(false)}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-xl transition-all"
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