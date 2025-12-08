import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { Download, Check, X, Clock, AlertCircle } from 'lucide-react';

const CandidaturesList = () => {
  const { user } = useAuth();
  const [candidatures, setCandidatures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCandidatures = async () => {
      try {
        if (!user || !user.accountId) {
          throw new Error('Utilisateur non connecté ou ID de compte manquant');
        }
        const response = await axios.get(`/api/entreprise/candidatures`);
        setCandidatures(response.data);
        setLoading(false);
      } catch (err) {
        // Log serveur détaillé si disponible (body retourné par l'API)
        console.error('Erreur lors du chargement des candidatures:', err.response?.data || err.message || err);
        const serverMessage = err.response?.data || err.message || 'Erreur lors du chargement des candidatures';
        setError(serverMessage);
        setLoading(false);
      }
    };

    if (user && user.accountId) {
      fetchCandidatures();
    }
  }, [user, user?.accountId]);

  const handleUpdateStatus = async (candidatureId, newStatus) => {
    try {
      await axios.put(`/api/entreprise/candidatures/${candidatureId}/status?validate=${newStatus}`);
      
      // Mettre à jour l'état local
      setCandidatures(candidatures.map(cand => 
        cand.id === candidatureId ? { ...cand, validate: newStatus } : cand
      ));
      
      alert(`Candidature ${newStatus ? 'acceptée' : 'refusée'} avec succès`);
    } catch (err) {
      console.error('Erreur lors de la mise à jour du statut:', err);
      alert('Erreur lors de la mise à jour du statut');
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

  if (loading) return <div>Chargement des candidatures...</div>;
  if (error) return <div className="text-red-500">{error}</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Gestion des candidatures</h1>
      
      <div className="grid gap-4">
        {candidatures.map((candidature) => (
          <div key={candidature.id} className="border rounded-lg p-4 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold">
                  {candidature.etudiant?.prenom} {candidature.etudiant?.nom}
                </h2>
                <p className="text-gray-600">{candidature.offre?.titre}</p>
                <p className="mt-2">{candidature.message}</p>
                <p className="text-sm text-gray-500 mt-2">
                  Postulé le: {new Date(candidature.datePostulation).toLocaleDateString()}
                </p>
              </div>
              
              <div className="flex flex-col space-y-2">
                {candidature.cvPath && (
                  <button
                    onClick={() => downloadCV(candidature.id)}
                    className="flex items-center text-blue-600 hover:text-blue-800"
                  >
                    <Download className="h-4 w-4 mr-1" /> Télécharger CV
                  </button>
                )}
                
                <div className="flex space-x-2">
                  {!candidature.validate ? (
                    <>
                      <button
                        onClick={() => handleUpdateStatus(candidature.id, true)}
                        className="flex items-center bg-green-100 text-green-700 px-3 py-1 rounded hover:bg-green-200"
                      >
                        <Check className="h-4 w-4 mr-1" /> Accepter
                      </button>

                      <button
                        onClick={() => handleUpdateStatus(candidature.id, false)}
                        className="flex items-center bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200"
                      >
                        <X className="h-4 w-4 mr-1" /> Refuser
                      </button>
                    </>
                  ) : (
                    <button
                      className="flex items-center bg-green-50 text-green-700 px-3 py-1 rounded cursor-default"
                      disabled
                    >
                      <Check className="h-4 w-4 mr-1" /> Acceptée
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {candidatures.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <AlertCircle className="h-12 w-12 mx-auto text-gray-300" />
            <p className="mt-2">Aucune candidature pour le moment</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidaturesList;
