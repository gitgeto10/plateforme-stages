import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { ArrowLeft, Edit3 } from 'lucide-react'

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
    if (!d) return ''
    try {
      return new Date(d).toLocaleDateString('fr-FR')
    } catch {
      return d
    }
  }

  if (loading) return <div className="p-6">Chargement...</div>
  if (!offer) return <div className="p-6">Offre introuvable</div>

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="btn-secondary flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour
          </button>
          <h1 className="text-2xl font-bold text-gray-900">
            Détails de l&apos;offre
          </h1>
        </div>

        <Link
          to={`/entreprise/offres/${id}/modifier`}
          className="btn-primary flex items-center gap-2"
        >
          <Edit3 className="h-4 w-4" />
          Modifier
        </Link>
      </div>

      <div className="card space-y-6">
        {/* Informations générales */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Informations générales</h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-gray-500">Titre du stage</p>
              <p className="font-medium">
                 {offer.titre || offer.description || 'Non précisé'}      
                          </p>
            </div>
            <div>
              <p className="text-gray-500">Description</p>
              <p className="font-medium whitespace-pre-line">
                {offer.description || 'Non précisé'}
              </p>
            </div>
            <div>
              <p className="text-gray-500">Filière</p>
             <p className="font-medium">{offer.filiere || 'Non renseignée'}</p>

            </div>
            <div>
              <p className="text-gray-500">Type de stage</p>
             <p className="font-medium">{offer.typeStage || 'Non renseigné'}</p>

            </div>
            <div>
              <p className="text-gray-500">Compétences requises</p>
              <p className="font-medium">{offer.competences || 'Non renseignées'}</p>

            </div>
          </div>
        </div>

        {/* Durée et dates */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Durée et dates</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Durée</p>
              <p className="font-medium">{offer.duree || 'Non précisé'}</p>
            </div>
            <div>
              <p className="text-gray-500">Date de début</p>
              <p className="font-medium">{formatDate(offer.dateOff)}</p>
            </div>
            <div>
              <p className="text-gray-500">Date de fin</p>
              <p className="font-medium">{formatDate(offer.dateEnd)}</p>
            </div>
          </div>
        </div>

        {/* Localisation */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Localisation</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Ville</p>
              <p className="font-medium">{offer.ville || 'Non précisé'}</p>
            </div>
            <div>
              <p className="text-gray-500">Adresse complète</p>
              <p className="font-medium">{offer.adresse || 'Non renseignée'}</p>

            </div>
          </div>
        </div>

        {/* Autres informations */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Autres informations</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Rémunération</p>
             <p className="font-medium">{offer.remuneration || 'Non renseignée'}</p>

            </div>
            <div>
              <p className="text-gray-500">Nombre de places</p>
              <p className="font-medium">
                {offer.nombrePlaces != null ? offer.nombrePlaces : 'Non renseigné'}
              </p>
            </div>
          </div>
        </div>

        {/* Candidatures éventuelles */}
        {Array.isArray(offer.applications) && offer.applications.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-2">
              Candidatures ({offer.applications.length})
            </h3>
            <ul className="list-disc list-inside text-sm text-gray-700">
              {offer.applications.map((app) => (
                <li key={app.id}>
                  {app.account?.user?.name || 'Candidat'} – statut :{' '}
                  {app.status || 'inconnu'}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}

export default OfferDetails