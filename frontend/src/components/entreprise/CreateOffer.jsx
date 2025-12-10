import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { ArrowLeft, Save, AlertCircle, CheckCircle, Loader } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const CreateOffer = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    domainId: '',
    competences: '',
    duree: '',
    dateDebut: '',
    dateFin: '',
    ville: '',
    adresse: '',
    remuneration: '',
    nombrePlaces: 1,
    typeStage: 'Stage obligatoire'
  })

  const [domains, setDomains] = useState([])
  const [loadingDomains, setLoadingDomains] = useState(true)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  // Charger les domaines au montage du composant
  useEffect(() => {
    const fetchDomains = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/domains')
        console.log('✓ Domaines chargés:', response.data)
        setDomains(Array.isArray(response.data) ? response.data : [])
      } catch (error) {
        console.error('✗ Erreur chargement domaines:', error)
        setError('Impossible de charger les domaines. Veuillez réessayer.')
      } finally {
        setLoadingDomains(false)
      }
    }
    fetchDomains()
  }, [])

  // Gestion des changements de champs
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  // Validation du formulaire
  const validateForm = () => {
    // Champs obligatoires
    if (!formData.description?.trim()) {
      setError('La description est requise')
      return false
    }

    if (!formData.duree?.trim()) {
      setError('La durée est requise')
      return false
    }

    if (!formData.dateDebut) {
      setError('La date de début est requise')
      return false
    }

    if (!formData.domainId) {
      setError('Veuillez sélectionner un domaine')
      return false
    }

    // Validation des dates
    if (formData.dateDebut && formData.dateFin) {
      const debut = new Date(formData.dateDebut)
      const fin = new Date(formData.dateFin)
      
      if (debut > fin) {
        setError('La date de début doit être antérieure à la date de fin')
        return false
      }
    }

    // Validation du nombre de places
    const places = Number(formData.nombrePlaces)
    if (places < 1 || places > 100) {
      setError('Le nombre de places doit être entre 1 et 100')
      return false
    }

    return true
  }

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validation
    if (!validateForm()) {
      return
    }

    // Vérifier que l'utilisateur est connecté
    if (!user?.accountId) {
      setError('Vous devez être connecté pour créer une offre')
      return
    }

    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      // Formatage des dates au format yyyy-MM-dd
      const formatDate = (dateString) => {
        if (!dateString) return null
        const date = new Date(dateString)
        return date.toISOString().split('T')[0]
      }

      // Préparation du payload
      const payload = {
        titre: formData.titre?.trim() || null,
        description: formData.description.trim(),
        domainId: Number(formData.domainId),
        competences: formData.competences?.trim() || null,
        duree: formData.duree.trim(),
        dateOff: formatDate(formData.dateDebut),
        dateEnd: formData.dateFin ? formatDate(formData.dateFin) : null,
        ville: formData.ville?.trim() || null,
        adresse: formData.adresse?.trim() || null,
        remuneration: formData.remuneration?.trim() || null,
        nombrePlaces: Number(formData.nombrePlaces),
        typeStage: formData.typeStage,
        creatorId: user.accountId
      }

      console.log('📤 Envoi du payload:', payload)

      // Envoi de la requête
      const response = await axios.post(
        'http://localhost:8080/api/offers',
        payload,
        {
          withCredentials: true,
          headers: {
            'Content-Type': 'application/json'
          }
        }
      )

      console.log('✓ Réponse serveur:', response.data)

      if (response.status === 201 || response.status === 200) {
        setSuccess(true)
        
        // Redirection après 1.5 secondes
        setTimeout(() => {
          navigate('/entreprise/offres', {
            state: { 
              success: 'Offre créée avec succès !' 
            }
          })
        }, 1500)
      }

    } catch (error) {
      console.error('✗ Erreur création offre:', error)
      
      // Gestion des erreurs
      if (error.response) {
        // Erreur du serveur
        const errorMsg = typeof error.response.data === 'string' 
          ? error.response.data 
          : error.response.data?.message || 'Erreur lors de la création de l\'offre'
        setError(errorMsg)
      } else if (error.request) {
        // Pas de réponse du serveur
        setError('Impossible de contacter le serveur. Vérifiez votre connexion.')
      } else {
        // Autre erreur
        setError(error.message || 'Une erreur inattendue s\'est produite')
      }
    } finally {
      setLoading(false)
    }
  }

  // Réinitialisation du formulaire
  const handleReset = () => {
    setFormData({
      titre: '',
      description: '',
      domainId: '',
      competences: '',
      duree: '',
      dateDebut: '',
      dateFin: '',
      ville: '',
      adresse: '',
      remuneration: '',
      nombrePlaces: 1,
      typeStage: 'Stage obligatoire'
    })
    setError('')
    setSuccess(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* En-tête */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => navigate('/entreprise/offres')}
            className="group p-3 hover:bg-white rounded-xl transition-all shadow-sm"
            disabled={loading}
          >
            <ArrowLeft className="h-6 w-6 text-gray-600 group-hover:text-indigo-600 transition-colors" />
          </button>
          
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 shadow-2xl flex-1">
            <h1 className="text-4xl font-bold text-white mb-2">
              Créer une offre de stage
            </h1>
            <p className="text-indigo-100 text-lg">
              Publiez une nouvelle opportunité pour les étudiants
            </p>
          </div>
        </div>

        {/* Messages d'alerte */}
        {error && (
          <div className="bg-red-50 border-2 border-red-200 text-red-800 px-6 py-4 rounded-xl flex items-start gap-3 shadow-sm animate-shake">
            <AlertCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Erreur</p>
              <p className="text-sm">{error}</p>
            </div>
          </div>
        )}

        {success && (
          <div className="bg-green-50 border-2 border-green-200 text-green-800 px-6 py-4 rounded-xl flex items-start gap-3 shadow-sm animate-bounce-in">
            <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Succès !</p>
              <p className="text-sm">Offre créée avec succès. Redirection en cours...</p>
            </div>
          </div>
        )}

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border overflow-hidden">
          
          {/* Section 1: Informations générales */}
          <div className="p-8 border-b">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-2 w-2 bg-indigo-600 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">Informations générales</h3>
            </div>
            
            <div className="space-y-6">
              {/* Titre */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Titre du stage
                </label>
                <input
                  name="titre"
                  type="text"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                  placeholder="Ex: Développeur Full Stack"
                  value={formData.titre}
                  onChange={handleChange}
                  disabled={loading}
                />
                <p className="mt-2 text-xs text-gray-500">Optionnel - Si vide, le domaine sera utilisé</p>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  rows={6}
                  required
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none"
                  placeholder="Décrivez les missions, les objectifs et le contexte du stage..."
                  value={formData.description}
                  onChange={handleChange}
                  disabled={loading}
                />
                <p className="mt-2 text-xs text-gray-500">
                  {formData.description.length} caractères
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Domaine */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-3">
                    Domaine <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="domainId"
                    value={formData.domainId}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                    required
                    disabled={loading || loadingDomains}
                  >
                    <option value="">
                      {loadingDomains ? 'Chargement...' : 'Sélectionnez un domaine'}
                    </option>
                    {domains.map((domain) => (
                      <option key={domain.id} value={domain.id}>
                        {domain.name}
                      </option>
                    ))}
                  </select>
                  {!loadingDomains && domains.length > 0 && (
                    <p className="mt-2 text-xs text-gray-500">
                      {domains.length} domaine(s) disponible(s)
                    </p>
                  )}
                </div>

                {/* Type de stage */}
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-3">
                    Type de stage
                  </label>
                  <select
                    name="typeStage"
                    className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                    value={formData.typeStage}
                    onChange={handleChange}
                    disabled={loading}
                  >
                    <option value="Stage obligatoire">Stage obligatoire</option>
                    <option value="Stage optionnel">Stage optionnel</option>
                    <option value="PFE">Projet de Fin d'Études (PFE)</option>
                  </select>
                </div>
              </div>

              {/* Compétences */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Compétences requises
                </label>
                <textarea
                  name="competences"
                  rows={4}
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all resize-none"
                  placeholder="Ex: Java, Spring Boot, React, SQL..."
                  value={formData.competences}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Durée et dates */}
          <div className="p-8 bg-purple-50 border-b">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">Durée et dates</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Durée */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Durée <span className="text-red-500">*</span>
                </label>
                <input
                  name="duree"
                  type="text"
                  required
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                  placeholder="Ex: 3 mois"
                  value={formData.duree}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Date début */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Date de début <span className="text-red-500">*</span>
                </label>
                <input
                  name="dateDebut"
                  type="date"
                  required
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                  value={formData.dateDebut}
                  onChange={handleChange}
                  disabled={loading}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              {/* Date fin */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Date de fin
                </label>
                <input
                  name="dateFin"
                  type="date"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                  value={formData.dateFin}
                  onChange={handleChange}
                  disabled={loading}
                  min={formData.dateDebut || new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>
          </div>

          {/* Section 3: Localisation */}
          <div className="p-8 bg-blue-50 border-b">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">Localisation</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Ville */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Ville
                </label>
                <input
                  name="ville"
                  type="text"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="Ex: Casablanca"
                  value={formData.ville}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Adresse */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Adresse complète
                </label>
                <input
                  name="adresse"
                  type="text"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                  placeholder="Ex: 123 Boulevard Mohamed V"
                  value={formData.adresse}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {/* Section 4: Autres informations */}
          <div className="p-8 bg-emerald-50">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-2 w-2 bg-emerald-600 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">Autres informations</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Rémunération */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Rémunération
                </label>
                <input
                  name="remuneration"
                  type="text"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  placeholder="Ex: 2000 MAD/mois"
                  value={formData.remuneration}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              {/* Nombre de places */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Nombre de places
                </label>
                <input
                  name="nombrePlaces"
                  type="number"
                  min="1"
                  max="100"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all"
                  value={formData.nombrePlaces}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          {/* Boutons d'action */}
          <div className="p-8 bg-gray-50 flex gap-4">
            <button
              type="submit"
              disabled={loading || loadingDomains || success}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 transition-all"
            >
              {loading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Création en cours...
                </>
              ) : success ? (
                <>
                  <CheckCircle className="h-5 w-5" />
                  Offre créée !
                </>
              ) : (
                <>
                  <Save className="h-5 w-5" />
                  Publier l'offre
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={loading || success}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-4 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Réinitialiser
            </button>

            <button
              type="button"
              onClick={() => navigate('/entreprise/offres')}
              disabled={loading}
              className="flex-1 bg-white hover:bg-gray-50 text-gray-700 font-bold py-4 px-6 rounded-xl border-2 border-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Annuler
            </button>
          </div>
        </form>

        {/* Info debug (à retirer en production) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="bg-gray-800 text-white p-4 rounded-xl text-xs font-mono">
            <p className="font-bold mb-2">🔧 Debug Info:</p>
            <p>User ID: {user?.accountId || 'Non connecté'}</p>
            <p>Domaines: {domains.length} chargé(s)</p>
            <p>Loading: {loading ? 'Oui' : 'Non'}</p>
          </div>
        )}
      </div>

      {/* Styles CSS personnalisés */}
      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }

        @keyframes bounce-in {
          0% { transform: scale(0.8); opacity: 0; }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); opacity: 1; }
        }

        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }

        .animate-bounce-in {
          animation: bounce-in 0.5s ease-out;
        }
      `}</style>
    </div>
  )
}

export default CreateOffer