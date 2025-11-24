import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { ArrowLeft } from 'lucide-react'

const OfferEdit = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    filiere: '',
    competences: '',
    duree: '',
    dateOff: '',
    dateEnd: '',
    ville: '',
    adresse: '',
    remuneration: '',
    nombrePlaces: 1,
    typeStage: 'Stage obligatoire'
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchOffer = async () => {
      try {
        const res = await axios.get(`/api/offers/${id}`)
        const o = res.data

        setFormData({
          titre: o.titre || '',
          description: o.description || '',
          filiere: o.filiere || '',
          competences: o.competences || '',
          duree: o.duree || '',
          dateOff: o.dateOff || '',
          dateEnd: o.dateEnd || '',
          ville: o.ville || '',
          adresse: o.adresse || '',
          remuneration: o.remuneration || '',
          nombrePlaces: o.nombrePlaces ?? 1,
          typeStage: o.typeStage || 'Stage obligatoire'
        })
      } catch (e) {
        console.error('Erreur chargement offre pour édition', e)
        setError("Impossible de charger l'offre")
      } finally {
        setLoading(false)
      }
    }

    fetchOffer()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const payload = {
        id_off: Number(id),
        titre: formData.titre || null,
        description: formData.description,
        ville: formData.ville,
        duree: formData.duree,
        dateOff: formData.dateOff || null,
        dateEnd: formData.dateEnd || null,
        filiere: formData.filiere,
        competences: formData.competences,
        adresse: formData.adresse,
        remuneration: formData.remuneration,
        nombrePlaces: Number(formData.nombrePlaces || 0),
        typeStage: formData.typeStage
      }

      await axios.put(`/api/offers/${id}`, payload)
      navigate('/entreprise/offres')
    } catch (e) {
      console.error('Erreur mise à jour offre', e)
      setError("Erreur lors de l'enregistrement de l'offre")
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="p-6">Chargement...</div>
  if (error && !formData.description) return <div className="p-6">{error}</div>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <button
          onClick={() => navigate(-1)}
          className="btn-secondary flex items-center gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          Modifier l&apos;offre
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="card max-w-4xl space-y-6">
        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-100 px-3 py-2 rounded">
            {error}
          </div>
        )}

        {/* Informations générales */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Informations générales</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Titre du stage
              </label>
              <input
                type="text"
                name="titre"
                className="input-field"
                value={formData.titre}
                onChange={handleChange}
                placeholder="Ex: Développeur Full Stack"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description du stage
              </label>
              <textarea
                name="description"
                rows={5}
                className="input-field"
                value={formData.description}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filière
                </label>
                <select
                  name="filiere"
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
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type de stage
                </label>
                <select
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Compétences requises
              </label>
              <textarea
                name="competences"
                rows={3}
                className="input-field"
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Durée
              </label>
              <input
                type="text"
                name="duree"
                className="input-field"
                value={formData.duree}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date de début
              </label>
              <input
                type="date"
                name="dateOff"
                className="input-field"
                value={formData.dateOff || ''}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Date de fin
              </label>
              <input
                type="date"
                name="dateEnd"
                className="input-field"
                value={formData.dateEnd || ''}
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ville
              </label>
              <input
                type="text"
                name="ville"
                className="input-field"
                value={formData.ville}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Adresse complète
              </label>
              <input
                type="text"
                name="adresse"
                className="input-field"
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
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rémunération
              </label>
              <input
                type="text"
                name="remuneration"
                className="input-field"
                value={formData.remuneration}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de places
              </label>
              <input
                type="number"
                name="nombrePlaces"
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
            disabled={saving}
            className="btn-primary"
          >
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
          <Link to="/entreprise/offres" className="btn-secondary">
            Annuler
          </Link>
        </div>
      </form>
    </div>
  )
}

export default OfferEdit