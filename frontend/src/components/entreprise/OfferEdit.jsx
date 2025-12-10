import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import { ArrowLeft, Save, AlertCircle } from 'lucide-react'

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

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="text-gray-600 font-medium mt-4">Chargement de l'offre...</p>
      </div>
    )
  }

  if (error && !formData.description) {
    return (
      <div className="bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 p-6 rounded-r-2xl">
        <div className="flex items-start">
          <AlertCircle className="h-6 w-6 text-red-600 mt-0.5" />
          <p className="ml-4 text-sm font-medium text-red-800">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* En-tête */}
      <div className="flex items-center gap-6">
        <button
          onClick={() => navigate(-1)}
          className="group p-3 hover:bg-gray-100 rounded-xl transition-all border-2 border-transparent hover:border-gray-200"
        >
          <ArrowLeft className="h-6 w-6 text-gray-600 group-hover:text-gray-900" />
        </button>
        <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 shadow-2xl flex-1">
          <h1 className="text-4xl font-bold text-white mb-2">Modifier l'offre</h1>
          <p className="text-blue-100 text-lg">Mettez à jour les informations de votre offre</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 max-w-5xl">
        {error && (
          <div className="m-6 bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-200 px-6 py-4 rounded-xl flex items-start gap-3">
            <AlertCircle className="h-6 w-6 text-red-600 flex-shrink-0" />
            <p className="text-sm font-semibold text-red-800">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Informations générales */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-2 w-2 bg-indigo-600 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">Informations générales</h3>
            </div>
            <div className="space-y-6 bg-gradient-to-br from-gray-50 to-blue-50 p-6 rounded-xl border border-gray-200">
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Titre du stage
                </label>
                <input
                  type="text"
                  name="titre"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  value={formData.titre}
                  onChange={handleChange}
                  placeholder="Ex: Développeur Full Stack"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Description du stage
                </label>
                <textarea
                  name="description"
                  rows={6}
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-3">
                    Filière
                  </label>
                  <select
                    name="filiere"
                    className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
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
                  <label className="block text-sm font-bold text-gray-900 mb-3">
                    Type de stage
                  </label>
                  <select
                    name="typeStage"
                    className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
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
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Compétences requises
                </label>
                <textarea
                  name="competences"
                  rows={4}
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                  value={formData.competences}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Durée et dates */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">Durée et dates</h3>
            </div>
            <div className="grid grid-cols-3 gap-6 bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-200">
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Durée
                </label>
                <input
                  type="text"
                  name="duree"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  value={formData.duree}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Date de début
                </label>
                <input
                  type="date"
                  name="dateOff"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  value={formData.dateOff || ''}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Date de fin
                </label>
                <input
                  type="date"
                  name="dateEnd"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  value={formData.dateEnd || ''}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Localisation */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">Localisation</h3>
            </div>
            <div className="grid grid-cols-2 gap-6 bg-gradient-to-br from-blue-50 to-cyan-50 p-6 rounded-xl border border-blue-200">
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Ville
                </label>
                <input
                  type="text"
                  name="ville"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  value={formData.ville}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Adresse complète
                </label>
                <input
                  type="text"
                  name="adresse"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  value={formData.adresse}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Autres informations */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-2 w-2 bg-emerald-600 rounded-full"></div>
              <h3 className="text-2xl font-bold text-gray-900">Autres informations</h3>
            </div>
            <div className="grid grid-cols-2 gap-6 bg-gradient-to-br from-emerald-50 to-teal-50 p-6 rounded-xl border border-emerald-200">
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Rémunération
                </label>
                <input
                  type="text"
                  name="remuneration"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  value={formData.remuneration}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">
                  Nombre de places
                </label>
                <input
                  type="number"
                  name="nombrePlaces"
                  min="1"
                  className="w-full px-4 py-3.5 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  value={formData.nombrePlaces}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4 pt-8 border-t-2 border-gray-100">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-50 transform hover:scale-105"
            >
              {saving ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Enregistrement...
                </>
              ) : (
                <>
                  <Save className="h-5 w-5" />
                  Enregistrer
                </>
              )}
            </button>
            <Link to="/entreprise/offres" className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-xl transition-all text-center">
              Annuler
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default OfferEdit