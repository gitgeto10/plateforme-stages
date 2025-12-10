import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { 
  ArrowLeft, 
  Edit3, 
  MapPin, 
  Calendar, 
  Clock, 
  Briefcase, 
  DollarSign, 
  Users, 
  FileText, 
  Building2,
  Award,
  Target
} from 'lucide-react'

const OfferDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [offer, setOffer] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOffer = async () => {
      try {
        const res = await axios.get(`/api/offers/${id}`)
        setOffer(res.data)
      } catch (e) {
        console.error('Erreur chargement offre', e)
      } finally {
        setLoading(false)
      }
    }
    fetchOffer()
  }, [id])

  const formatDate = (d) => {
    if (!d) return 'Non précisé'
    try {
      return new Date(d).toLocaleDateString('fr-FR', {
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
        <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-gray-600 font-medium mt-4">Chargement des détails...</p>
      </div>
    )
  }

  if (!offer) {
    return (
      <div className="bg-red-50 border-2 border-red-200 rounded-xl p-8 text-center">
        <p className="text-red-600 font-semibold">Offre introuvable</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="group p-3 hover:bg-white rounded-xl transition-all shadow-sm border-2 border-transparent hover:border-gray-200"
          >
            <ArrowLeft className="h-6 w-6 text-gray-600 group-hover:text-blue-600 transition-colors" />
          </button>
          <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 shadow-2xl flex-1">
            <h1 className="text-4xl font-bold text-white mb-2">
              {offer.titre || offer.domain?.name || 'Détails de l\'offre'}
            </h1>
            <p className="text-blue-100 text-lg">Informations complètes de l'offre de stage</p>
          </div>
        </div>
        <Link
          to={`/entreprise/offres/${id}/modifier`}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-3 transform hover:scale-105"
        >
          <Edit3 className="h-5 w-5" />
          Modifier l'offre
        </Link>
      </div>

      {/* Informations principales */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        {/* En-tête coloré */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {offer.titre || offer.domain?.name || 'Stage'}
              </h2>
              <div className="flex items-center gap-4 text-blue-100">
                <span className="flex items-center gap-2">
                  <Building2 className="h-4 w-4" />
                  {offer.creator?.name || 'Entreprise'}
                </span>
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  {offer.nombrePlaces || 1} place{offer.nombrePlaces > 1 ? 's' : ''}
                </span>
              </div>
            </div>
            <span className="px-6 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white font-bold text-sm">
              {offer.typeStage || 'Stage obligatoire'}
            </span>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Description */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <FileText className="h-5 w-5 text-white" />
              </div>
              Description du poste
            </h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {offer.description || 'Aucune description disponible'}
            </p>
          </div>

          {/* Informations principales en grille */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Détails du stage */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase className="h-5 w-5 text-purple-600" />
                Détails du stage
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl shadow-lg">
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Filière</p>
                    <p className="text-sm font-bold text-gray-900">{offer.filiere || 'Non renseignée'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl shadow-lg">
                    <Clock className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Durée</p>
                    <p className="text-sm font-bold text-gray-900">{offer.duree || 'Non précisée'}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-3 rounded-xl shadow-lg">
                    <DollarSign className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Rémunération</p>
                    <p className="text-sm font-bold text-gray-900">{offer.remuneration || 'Non renseignée'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Dates et localisation */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-emerald-600" />
                Dates et localisation
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl shadow-lg">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Date de début</p>
                    <p className="text-sm font-bold text-gray-900">{formatDate(offer.dateOff)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl shadow-lg">
                    <Calendar className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Date de fin</p>
                    <p className="text-sm font-bold text-gray-900">{formatDate(offer.dateEnd)}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-3 rounded-xl shadow-lg">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Localisation</p>
                    <p className="text-sm font-bold text-gray-900">{offer.ville || 'Non précisée'}</p>
                    {offer.adresse && (
                      <p className="text-xs text-gray-600 mt-1">{offer.adresse}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compétences requises */}
          {offer.competences && (
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-amber-600" />
                Compétences requises
              </h3>
              <p className="text-gray-700 leading-relaxed">{offer.competences}</p>
            </div>
          )}

          {/* Candidatures */}
          {Array.isArray(offer.applications) && offer.applications.length > 0 && (
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Candidatures ({offer.applications.length})
              </h3>
              <div className="space-y-3">
                {offer.applications.map((app) => (
                  <div key={app.id} className="bg-white p-4 rounded-xl border border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                        {app.account?.name?.[0] || 'C'}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{app.account?.name || 'Candidat'}</p>
                        <p className="text-xs text-gray-500">{app.account?.email || ''}</p>
                      </div>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      app.validate === true ? 'bg-emerald-100 text-emerald-700' :
                      app.validate === false ? 'bg-red-100 text-red-700' :
                      'bg-amber-100 text-amber-700'
                    }`}>
                      {app.validate === true ? 'Acceptée' : app.validate === false ? 'Refusée' : 'En attente'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default OfferDetails