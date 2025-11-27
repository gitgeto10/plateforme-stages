import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { ArrowLeft, Save, AlertCircle } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const CreateOffer = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    filiere: '',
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
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const validateForm = () => {
    if (!formData.description || !formData.duree || !formData.dateDebut) {
      setError('Veuillez remplir au moins la description, la durée et la date de début')
      return false
    }

    if (formData.dateDebut && formData.dateFin && new Date(formData.dateDebut) > new Date(formData.dateFin)) {
      setError('La date de début doit être antérieure à la date de fin')
      return false
    }

    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

      setLoading(true)
      try {
       // Mapping filière -> domain id (adapter les ids selon  DB)
        const domainMap = {
          'Informatique': 1,
          'Genie Civil': 2,
          'Genie Electrique': 3,
          'Management': 4,
          'Finance': 5,
          'Marketing': 6,
          'Design': 7
        }

        // Adapter les champs du formulaire à l'entité Offer (backend)
        // Envoi des champs `creatorId` et `domainId` (correspondent à OfferDTO)
        const payload = {
          titre: formData.titre || null,
          dateOff: formData.dateDebut,
          dateEnd: formData.dateFin || null,
          description: formData.description,
          ville: formData.ville,
          duree: formData.duree,
          filiere: formData.filiere,
          competences: formData.competences,
          adresse: formData.adresse,
          remuneration: formData.remuneration,
          nombrePlaces: Number(formData.nombrePlaces || 0),
          typeStage: formData.typeStage,
          creatorId: user?.accountId || null,
          domainId: formData.filiere ? domainMap[formData.filiere] : null
        }

     await axios.post('/api/offers', payload)

     navigate('/entreprise/offres')
  }  catch (error) {
     console.error('Error creating offer:', error)
     setError(error.response?.data?.message || "Erreur lors de la création de l'offre")
     setLoading(false)
  }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/entreprise/offres')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Créer une offre de stage</h1>
          <p className="text-gray-500 mt-1">Publiez une nouvelle offre de stage</p>
        </div>
      </div>

      <div className="card max-w-4xl">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <AlertCircle className="h-5 w-5" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Informations générales */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Informations générales</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="titre" className="block text-sm font-medium text-gray-700 mb-2">
                  Titre du stage
                </label>
                <input
                  id="titre"
                  name="titre"
                  type="text"
                  className="input-field"
                  placeholder="Ex: Développeur Full Stack"
                  value={formData.titre}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  Description du stage *
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  required
                  className="input-field"
                  placeholder="Décrivez les missions, responsabilités et objectifs du stage..."
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="filiere" className="block text-sm font-medium text-gray-700 mb-2">
                    Filière *
                  </label>
                  <select
                    id="filiere"
                    name="filiere"
                    required
                    className="input-field"
                    value={formData.filiere}
                    onChange={handleChange}
                  >
                    <option value="">Sélectionner une filière</option>
                    <option value="Informatique">Informatique</option>
                    <option value="Genie Civil">Génie Civil</option>
                    <option value="Genie Electrique">Génie Électrique</option>
                    <option value="Management">Management</option>
                    <option value="Finance">Finance</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Design">Design</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="typeStage" className="block text-sm font-medium text-gray-700 mb-2">
                    Type de stage
                  </label>
                  <select
                    id="typeStage"
                    name="typeStage"
                    className="input-field"
                    value={formData.typeStage}
                    onChange={handleChange}
                  >
                    <option value="Stage obligatoire">Stage obligatoire</option>
                    <option value="Stage optionnel">Stage optionnel</option>
                    <option value="PFE">Projet de Fin d'Études (PFE)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="competences" className="block text-sm font-medium text-gray-700 mb-2">
                  Compétences requises
                </label>
                <textarea
                  id="competences"
                  name="competences"
                  rows={3}
                  className="input-field"
                  placeholder="Listez les compétences techniques et soft skills requises..."
                  value={formData.competences}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Durée et dates */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Durée et dates</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label htmlFor="duree" className="block text-sm font-medium text-gray-700 mb-2">
                  Durée *
                </label>
                <input
                  id="duree"
                  name="duree"
                  type="text"
                  required
                  className="input-field"
                  placeholder="Ex: 3 mois"
                  value={formData.duree}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="dateDebut" className="block text-sm font-medium text-gray-700 mb-2">
                  Date de début *
                </label>
                <input
                  id="dateDebut"
                  name="dateDebut"
                  type="date"
                  required
                  className="input-field"
                  value={formData.dateDebut}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="dateFin" className="block text-sm font-medium text-gray-700 mb-2">
                  Date de fin
                </label>
                <input
                  id="dateFin"
                  name="dateFin"
                  type="date"
                  className="input-field"
                  value={formData.dateFin}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Localisation */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Localisation</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="ville" className="block text-sm font-medium text-gray-700 mb-2">
                  Ville
                </label>
                <input
                  id="ville"
                  name="ville"
                  type="text"
                  className="input-field"
                  placeholder="Ex: Casablanca"
                  value={formData.ville}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-2">
                  Adresse complète
                </label>
                <input
                  id="adresse"
                  name="adresse"
                  type="text"
                  className="input-field"
                  placeholder="Adresse complète"
                  value={formData.adresse}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Autres informations */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Autres informations</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="remuneration" className="block text-sm font-medium text-gray-700 mb-2">
                  Rémunération
                </label>
                <input
                  id="remuneration"
                  name="remuneration"
                  type="text"
                  className="input-field"
                  placeholder="Ex: 2000 MAD/mois ou Non rémunéré"
                  value={formData.remuneration}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="nombrePlaces" className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de places
                </label>
                <input
                  id="nombrePlaces"
                  name="nombrePlaces"
                  type="number"
                  min="1"
                  className="input-field"
                  value={formData.nombrePlaces}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-6 border-t">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Création...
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
              onClick={() => navigate('/entreprise/offres')}
              className="btn-secondary"
            >
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateOffer
