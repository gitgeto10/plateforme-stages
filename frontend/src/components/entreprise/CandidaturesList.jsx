import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { Download, Check, X, AlertCircle, Mail, Calendar, Briefcase, User } from 'lucide-react';

const CandidaturesList = () => {
  const { user } = useAuth();
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchCandidatures = async () => {
      try {
        if (!user || !user.accountId) {
          throw new Error('Utilisateur non connecté ou ID de compte manquant');
        }
        
        const response = await axios.get(`/api/candidature/entreprise/${user.accountId}`);
        setCandidatures(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Erreur lors du chargement des candidatures:', err);
        setError('Erreur lors du chargement des candidatures');
        setLoading(false);
      }
    };

    if (user && user.accountId) {
      fetchCandidatures();
    }
  }, [user]);

  const handleAccept = async (candidatureId) => {
    try {
      await axios.put(`/api/candidature/entreprise/candidatures/${candidatureId}/status?validate=true`);
      
      setCandidatures(candidatures.map(cand => 
        cand.id === candidatureId ? { ...cand, validate: true } : cand
      ));
      
      alert('✅ Candidature acceptée avec succès');
    } catch (err) {
      console.error('Erreur lors de l\'acceptation:', err);
      alert('❌ Erreur lors de l\'acceptation de la candidature');
    }
  };

  const handleReject = async (candidatureId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir refuser cette candidature ?')) {
      return;
    }

    try {
      await axios.put(`/api/candidature/entreprise/candidatures/${candidatureId}/reject`);
      
      setCandidatures(candidatures.map(cand => 
        cand.id === candidatureId ? { ...cand, validate: false } : cand
      ));
      
      alert('❌ Candidature refusée');
    } catch (err) {
      console.error('Erreur lors du refus:', err);
      alert('❌ Erreur lors du refus de la candidature');
    }
  };

  const downloadCV = async (candidatureId) => {
    try {
      const response = await axios.get(`/api/candidature/cv/${candidatureId}`, {
        responseType: 'blob',
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `CV_${Date.now()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error('Erreur lors du téléchargement du CV:', err);
      alert('Erreur lors du téléchargement du CV');
    }
  };

  const getStatusBadge = (validate) => {
    if (validate === true) {
      return (
        <span className="flex items-center justify-center gap-2 bg-green-50 text-green-700 px-4 py-2.5 rounded-lg border border-green-200">
          <Check className="h-5 w-5" />
          <span className="font-semibold">Acceptée</span>
        </span>
      );
    } else if (validate === false) {
      return (
        <span className="flex items-center justify-center gap-2 bg-red-50 text-red-700 px-4 py-2.5 rounded-lg border border-red-200">
          <X className="h-5 w-5" />
          <span className="font-semibold">Refusée</span>
        </span>
      );
    } else {
      return (
        <span className="flex items-center justify-center gap-2 bg-orange-50 text-orange-700 px-4 py-2.5 rounded-lg border border-orange-200">
          <AlertCircle className="h-5 w-5" />
          <span className="font-semibold">En attente</span>
        </span>
      );
    }
  };

  const filteredCandidatures = candidatures.filter(cand => {
    if (filter === 'all') return true;
    if (filter === 'pending') return cand.validate === null;
    if (filter === 'accepted') return cand.validate === true;
    if (filter === 'rejected') return cand.validate === false;
    return false;
  });

  const stats = {
    total: candidatures.length,
    pending: candidatures.filter(c => c.validate === null).length,
    accepted: candidatures.filter(c => c.validate === true).length,
    rejected: candidatures.filter(c => c.validate === false).length,
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center">
          <AlertCircle className="h-5 w-5 text-red-600 mr-3" />
          <span className="text-red-800">{error}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Gestion des candidatures</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Total</p>
                  <p className="text-3xl font-bold text-gray-900 mt-1">{stats.total}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Briefcase className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">En attente</p>
                  <p className="text-3xl font-bold text-orange-600 mt-1">{stats.pending}</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-lg">
                  <AlertCircle className="h-6 w-6 text-orange-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Acceptées</p>
                  <p className="text-3xl font-bold text-green-600 mt-1">{stats.accepted}</p>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <Check className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">Refusées</p>
                  <p className="text-3xl font-bold text-red-600 mt-1">{stats.rejected}</p>
                </div>
                <div className="bg-red-100 p-3 rounded-lg">
                  <X className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              }`}
            >
              Toutes ({stats.total})
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'pending'
                  ? 'bg-orange-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              }`}
            >
              En attente ({stats.pending})
            </button>
            <button
              onClick={() => setFilter('accepted')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'accepted'
                  ? 'bg-green-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              }`}
            >
              Acceptées ({stats.accepted})
            </button>
            <button
              onClick={() => setFilter('rejected')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'rejected'
                  ? 'bg-red-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              }`}
            >
              Refusées ({stats.rejected})
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {filteredCandidatures.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm p-12 text-center">
              <AlertCircle className="h-16 w-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 text-lg font-medium">Aucune candidature trouvée</p>
            </div>
          ) : (
            filteredCandidatures.map((candidature) => (
              <div 
                key={candidature.id} 
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-200 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-lg">
                          <User className="h-6 w-6 text-white" />
                        </div>
                        
                        <div className="flex-1">
                          <h2 className="text-xl font-bold text-gray-900 mb-2">
                            {candidature.etudiantPrenom} {candidature.etudiantNom}
                          </h2>
                          
                          <div className="flex items-center text-gray-600 mb-2">
                            <Briefcase className="h-4 w-4 mr-2" />
                            <span className="font-medium">{candidature.offerTitle}</span>
                          </div>
                          
                          <div className="flex items-center text-gray-600 mb-3">
                            <Mail className="h-4 w-4 mr-2" />
                            <a 
                              href={`mailto:${candidature.etudiantEmail}`}
                              className="text-blue-600 hover:underline"
                            >
                              {candidature.etudiantEmail}
                            </a>
                          </div>

                          <div className="bg-gray-50 rounded-lg p-4 mb-3">
                            <p className="text-sm font-medium text-gray-700 mb-1">Message de motivation :</p>
                            <p className="text-gray-600 leading-relaxed">{candidature.message}</p>
                          </div>

                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar className="h-4 w-4 mr-2" />
                            Postulé le {new Date(candidature.createdAt).toLocaleDateString('fr-FR', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3 lg:min-w-[200px]">
                      {candidature.cvPath && (
                        <button
                          onClick={() => downloadCV(candidature.id)}
                          className="flex items-center justify-center gap-2 bg-gray-100 text-gray-700 px-4 py-2.5 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                        >
                          <Download className="h-4 w-4" />
                          Télécharger CV
                        </button>
                      )}
                      
                      {getStatusBadge(candidature.validate)}
                      
                      {candidature.validate === null && (
                        <div className="flex flex-col gap-2">
                          <button
                            onClick={() => handleAccept(candidature.id)}
                            className="flex items-center justify-center gap-2 bg-green-600 text-white px-4 py-2.5 rounded-lg hover:bg-green-700 transition-colors font-medium shadow-sm"
                          >
                            <Check className="h-4 w-4" />
                            Accepter
                          </button>

                          <button
                            onClick={() => handleReject(candidature.id)}
                            className="flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-2.5 rounded-lg hover:bg-red-700 transition-colors font-medium shadow-sm"
                          >
                            <X className="h-4 w-4" />
                            Refuser
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {candidature.validate === true && (
                  <div className="bg-green-50 border-t border-green-100 px-6 py-3">
                    <p className="text-sm text-green-700 font-medium">
                      ✓ Cette candidature a été acceptée
                    </p>
                  </div>
                )}
                
                {candidature.validate === false && (
                  <div className="bg-red-50 border-t border-red-100 px-6 py-3">
                    <p className="text-sm text-red-700 font-medium">
                      ✗ Cette candidature a été refusée
                    </p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidaturesList;