import React, { useState, useEffect } from 'react'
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
  const [domains, setDomains] = useState([])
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
    setError('')

    try {
      // Vérification que l'utilisateur est connecté
      if (!user || !user.accountId) {
        throw new Error("Vous devez être connecté pour créer une offre");
      }
      
      // Vérifier qu'un domaine est sélectionné
      if (!formData.filiere) {
        throw new Error("Veuillez sélectionner un domaine");
      }

      // Formatage des dates au format ISO
      const formatDate = (dateString) => {
        if (!dateString) return null;
        const date = new Date(dateString);
        return date.toISOString().split('T')[0]; // Format YYYY-MM-DD
      };

      // Préparation des données pour l'API
      const selectedDomain = domains.find(d => d.id === parseInt(formData.filiere));
      
      if (!selectedDomain) {
        throw new Error("Domaine sélectionné invalide");
      }
      
      const payload = {
        titre: formData.titre || null,
        dateOff: formatDate(formData.dateDebut),
        dateEnd: formatDate(formData.dateFin),
        description: formData.description,
        ville: formData.ville || null,
        duree: formData.duree || null,
        filiere: selectedDomain.name, // Utiliser le nom du domaine
        competences: formData.competences || null,
        adresse: formData.adresse || null,
        remuneration: formData.remuneration || null,
        nombrePlaces: Number(formData.nombrePlaces) || 1,
        typeStage: formData.typeStage || 'Stage obligatoire',
        creatorId: user.accountId,
        domainId: selectedDomain.id // Utiliser l'ID du domaine
      };

      console.log('Envoi des données au serveur:', payload);

      // Configuration de la requête avec timeout et gestion des erreurs améliorée
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        withCredentials: true,
        timeout: 10000, // Timeout de 10 secondes
        validateStatus: function (status) {
          return status >= 200 && status < 300; // Ne rejeter que pour les codes d'erreur
        }
      };

      const response = await axios.post('http://localhost:8080/api/offers', payload, config);
      console.log('Réponse du serveur:', response);

      if (response.status === 201) {
        // Redirection avec message de succès
        navigate('/entreprise/offres', { 
          state: { 
            success: 'Offre créée avec succès',
            offer: response.data
          } 
        });
      } else {
        throw new Error(`Réponse inattendue du serveur: ${response.status}`);
      }
    } catch (error) {
      console.error('Erreur lors de la création de l\'offre:', error);
      
      // Gestion des erreurs détaillée
      let errorMessage = "Une erreur est survenue lors de la création de l'offre";
      
      if (error.response) {
        // Erreur du serveur avec un code de statut
        console.error('Détails de l\'erreur:', error.response);
        
        if (error.response.status === 400) {
          errorMessage = "Données invalides : " + 
            (error.response.data || 'Veuillez vérifier les informations saisies');
        } else if (error.response.status === 401) {
          errorMessage = "Non autorisé. Veuillez vous reconnecter.";
        } else if (error.response.status === 500) {
          errorMessage = "Erreur interne du serveur. Veuillez réessayer plus tard.";
        } else if (error.response.data) {
          errorMessage = typeof error.response.data === 'string' 
            ? error.response.data 
            : JSON.stringify(error.response.data);
        }
      } else if (error.request) {
        // La requête a été faite mais aucune réponse n'a été reçue
        console.error('Pas de réponse du serveur:', error.request);
        errorMessage = "Le serveur ne répond pas. Vérifiez votre connexion internet et réessayez.";
      } else if (error.code === 'ECONNABORTED') {
        errorMessage = "La requête a expiré. Veuillez réessayer.";
      } else {
        // Une erreur s'est produite lors de la configuration de la requête
        console.error('Erreur de configuration de la requête:', error.message);
        errorMessage = `Erreur: ${error.message}`;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const fetchDomains = async () => {
      try {
        const response = await axios.get('http://localhost:8080/api/domains', {
          withCredentials: true
        });
        
        // S'assurer que response.data est un tableau
        if (Array.isArray(response.data)) {
          setDomains(response.data);
        } else {
          console.error('La réponse de l\'API n\'est pas un tableau:', response.data);
          setDomains([]);
        }
      } catch (error) {
        console.error('Erreur lors du chargement des domaines:', error);
        setDomains([]);
        setError('Impossible de charger la liste des domaines');
      }
    };
    
    fetchDomains();
  }, []);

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
                    value={formData.filiere}
                    onChange={handleChange}
                    className="mt-1 block w-full rounded-md border border-gray-300 py-2 px-3 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                    required
                    disabled={domains.length === 0}
                  >
                    <option value="">
                      {domains.length === 0 ? 'Chargement des domaines...' : 'Sélectionnez un domaine'}
                    </option>
                    {Array.isArray(domains) && domains.map((domain) => (
                      <option key={domain.id} value={domain.id}>
                        {domain.name}
                      </option>
                    ))}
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
