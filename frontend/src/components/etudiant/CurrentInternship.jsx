import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { Building2, Calendar, MapPin, User, MessageSquare, Send, Briefcase, Clock, Check, Phone, Mail, FileText, Coins, Download, ExternalLink, BadgeCheck, Clock as ClockIcon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const CurrentInternship = () => {
  const [internships, setInternships] = useState([]);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [conversations, setConversations] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchInternships();
    
    // Charger les conversations depuis le stockage local au chargement
    const savedConversations = localStorage.getItem('stageConversations');
    if (savedConversations) {
      setConversations(JSON.parse(savedConversations));
    }
  }, []);
  
  // Sauvegarder les conversations dans le stockage local à chaque mise à jour
  useEffect(() => {
    localStorage.setItem('stageConversations', JSON.stringify(conversations));
  }, [conversations]);

  const fetchInternships = async () => {
    try {
      setLoading(true);
      // Récupérer d'abord les candidatures validées
      const response = await axios.get(`/api/candidature/etudiant/${user.accountId}/stages`);
      
      // Ensuite, récupérer les détails complets de chaque candidature
      const detailedInternships = await Promise.all(
        response.data.map(async (internship) => {
          try {
            const detailsResponse = await axios.get(`/api/candidature/mes/${user.accountId}`);
            const matchingCandidature = detailsResponse.data.find(
              (cand) => cand.id === internship.id
            );
            return { ...internship, ...matchingCandidature };
          } catch (err) {
            console.error('Erreur lors du chargement des détails:', err);
            return internship;
          }
        })
      );
      
      setInternships(detailedInternships);
      
      if (detailedInternships.length > 0) {
        setSelectedInternship(detailedInternships[0]);
        // Charger les messages de la conversation
        setMessages(conversations[detailedInternships[0].id] || []);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Erreur lors du chargement des stages:', error);
      setError('Erreur lors du chargement des stages. Veuillez réessayer plus tard.');
      setLoading(false);
    }
  };
  
  const downloadCV = async (cvPath) => {
    try {
      const response = await axios.get(`/api/candidature/cv/${selectedInternship.id}`, {
        responseType: 'blob',
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', cvPath.split('/').pop() || 'CV.pdf');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Erreur lors du téléchargement du CV:', error);
      alert('Impossible de télécharger le CV pour le moment.');
    }
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedInternship) return;

    const newMsg = {
      id: Date.now(),
      text: newMessage,
      sender: 'student',
      timestamp: new Date().toISOString(),
      stageId: selectedInternship.id,
      senderName: 'Vous',
      receiverName: selectedInternship.entreprise || 'Entreprise'
    };
    
    // Mettre à jour les messages affichés
    setMessages(prev => [...prev, newMsg]);
    
    // Mettre à jour le stockage des conversations
    setConversations(prev => ({
      ...prev,
      [selectedInternship.id]: [...(prev[selectedInternship.id] || []), newMsg]
    }));
    
    // Réinitialiser le champ de saisie
    setNewMessage('');
    
    // Simuler une réponse automatique de l'entreprise après un court délai
    setTimeout(() => {
      const responseMsg = {
        id: Date.now() + 1,
        text: `Merci pour votre message. Nous vous répondrons dès que possible.`,
        sender: 'company',
        timestamp: new Date().toISOString(),
        stageId: selectedInternship.id,
        senderName: selectedInternship.entreprise || 'Entreprise',
        receiverName: 'Vous'
      };
      
      // Mettre à jour les messages affichés avec la réponse
      setMessages(prev => [...prev, responseMsg]);
      
      // Mettre à jour le stockage des conversations
      setConversations(prev => ({
        ...prev,
        [selectedInternship.id]: [...(prev[selectedInternship.id] || []), responseMsg]
      }));
    }, 1000);
    
    console.log('Message envoyé à l\'entreprise:', {
      stageId: selectedInternship.id,
      message: newMessage,
      date: new Date().toLocaleString()
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
        <p className="text-gray-600">Chargement de vos stages en cours...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 my-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-red-700">
              {error}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (internships.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100">
          <Briefcase className="h-6 w-6 text-blue-600" />
        </div>
        <h3 className="mt-2 text-lg font-medium text-gray-900">Aucun stage en cours</h3>
        <p className="mt-1 text-sm text-gray-500">
          Vous n'avez pas encore de stage validé. Consultez les offres disponibles pour postuler.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Mes Stages Validés</h1>
          <p className="mt-1 text-sm text-gray-500">
            Consultez vos stages en cours et interagissez avec les entreprises
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Liste des stages */}
          <div className="w-full md:w-1/3 space-y-4">
            {internships.map((internship) => (
              <div 
                key={internship.id}
                className={`bg-white rounded-lg shadow-sm border ${
                  selectedInternship?.id === internship.id 
                    ? 'ring-2 ring-blue-500 border-blue-300' 
                    : 'border-gray-200 hover:border-blue-300 hover:shadow-md'
                } transition-all duration-200 cursor-pointer overflow-hidden`}
                onClick={() => {
                  setSelectedInternship(internship);
                  // Charger les messages de la conversation
                  setMessages(conversations[internship.id] || []);
                }}
              >
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-gray-900 truncate">
                        {internship.offerTitle || 'Stage sans titre'}
                      </h3>
                      <div className="mt-1 flex items-center text-sm text-gray-500">
                        <Building2 className="flex-shrink-0 mr-1.5 h-4 w-4" />
                        <span className="truncate">{internship.entreprise || 'Entreprise non spécifiée'}</span>
                      </div>
                    </div>
                    <div className="ml-2 flex-shrink-0">
                      <BadgeCheck className="h-5 w-5 text-green-500" />
                    </div>
                  </div>
                  
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {internship.typeStage || 'Type non spécifié'}
                    </span>
                    {internship.duree && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        <ClockIcon className="mr-1 h-3 w-3" />
                        {internship.duree}
                      </span>
                    )}
                  </div>
                  
                  <div className="mt-2 flex items-center text-xs text-gray-500">
                    <MapPin className="flex-shrink-0 mr-1.5 h-3.5 w-3.5" />
                    <span className="truncate">{internship.ville || 'Lieu non spécifié'}</span>
                  </div>
                </div>
                
                <div className="bg-gray-50 px-4 py-2 text-xs text-gray-500 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span>Début: {new Date().toLocaleDateString()}</span>
                    <span className="inline-flex items-center text-green-600 font-medium">
                      <Check className="mr-1 h-3 w-3" />
                      Validé
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Détails du stage sélectionné */}
          <div className="flex-1">
            {selectedInternship && (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                {/* En-tête */}
                <div className="bg-white px-6 py-4 border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="flex items-center">
                        <h2 className="text-xl font-bold text-gray-900">
                          {selectedInternship.offerTitle || 'Détails du stage'}
                        </h2>
                        <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <Check className="mr-1 h-3 w-3" />
                          Stage validé
                        </span>
                      </div>
                      
                      <div className="mt-1 flex flex-wrap items-center text-sm text-gray-500">
                        <div className="flex items-center mr-4">
                          <Building2 className="h-4 w-4 mr-1 text-gray-400" />
                          <span>{selectedInternship.entreprise || 'Entreprise non spécifiée'}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                          <span>{selectedInternship.ville || 'Lieu non spécifié'}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-4 sm:mt-0 flex space-x-2">
                      {selectedInternship.cvPath && (
                        <button 
                          onClick={() => downloadCV(selectedInternship.cvPath)}
                          className="inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          <Download className="h-3.5 w-3.5 mr-1.5" />
                          Télécharger CV
                        </button>
                      )}
                      <a 
                        href={`/offres/${selectedInternship.offerId}`}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                      >
                        <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
                        Voir l'offre
                      </a>
                    </div>
                  </div>
                </div>
                
                {/* Contenu principal */}
                <div className="px-6 py-5">
                  <div className="space-y-8">
                    {/* Section Description */}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3">Description du poste</h3>
                      <div className="prose max-w-none text-gray-700">
                        {selectedInternship.offerDescription ? (
                          <p>{selectedInternship.offerDescription}</p>
                        ) : (
                          <p className="text-gray-400 italic">Aucune description disponible pour ce stage.</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Section Détails du stage */}
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-3">Détails du stage</h3>
                        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                          <div className="flex items-start">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <Briefcase className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">Type de stage</p>
                              <p className="text-sm text-gray-600">
                                {selectedInternship.typeStage || 'Non spécifié'}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-start">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <Coins className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">Rémunération</p>
                              <p className="text-sm text-gray-600">
                                {selectedInternship.remuneration || 'Non spécifiée'}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-start">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <ClockIcon className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">Durée</p>
                              <p className="text-sm text-gray-600">
                                {selectedInternship.duree || 'Non spécifiée'}
                              </p>
                            </div>
                          </div>
                          
                          {selectedInternship.cvPath && (
                            <div className="flex items-start">
                              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <FileText className="h-5 w-5 text-blue-600" />
                              </div>
                              <div className="ml-3">
                                <p className="text-sm font-medium text-gray-900">CV soumis</p>
                                <button
                                  onClick={() => downloadCV(selectedInternship.cvPath)}
                                  className="text-sm text-blue-600 hover:text-blue-800 hover:underline flex items-center"
                                >
                                  <Download className="h-3.5 w-3.5 mr-1" />
                                  Télécharger mon CV
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      {/* Section Contact */}
                      <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-3">Contact</h3>
                        <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                          <div className="flex items-start">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <Building2 className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">Entreprise</p>
                              <p className="text-sm text-gray-600">
                                {selectedInternship.entreprise || 'Non spécifiée'}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-start">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <User className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">Responsable</p>
                              <p className="text-sm text-gray-600">
                                {selectedInternship.contactName || 'Non spécifié'}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex items-start">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                              <Mail className="h-5 w-5 text-blue-600" />
                            </div>
                            <div className="ml-3">
                              <p className="text-sm font-medium text-gray-900">Email</p>
                              <a 
                                href={`mailto:${selectedInternship.emailContact || ''}`}
                                className="text-sm text-blue-600 hover:underline break-all"
                              >
                                {selectedInternship.emailContact || 'Non spécifié'}
                              </a>
                            </div>
                          </div>
                          
                          {selectedInternship.telephone && (
                            <div className="flex items-start">
                              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <Phone className="h-5 w-5 text-blue-600" />
                              </div>
                              <div className="ml-3">
                                <p className="text-sm font-medium text-gray-900">Téléphone</p>
                                <a 
                                  href={`tel:${selectedInternship.telephone}`}
                                  className="text-sm text-blue-600 hover:underline"
                                >
                                  {selectedInternship.telephone}
                                </a>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {/* Section Messagerie */}
                    <div className="mt-8">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-medium text-gray-900">
                          Messagerie avec {selectedInternship.entreprise || 'l\'entreprise'}
                        </h3>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          En ligne
                        </span>
                      </div>
                      
                      <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 h-64 overflow-y-auto mb-4 space-y-3">
                        {messages.length > 0 ? (
                          <>
                            <div className="text-center mb-4">
                              <span className="inline-block px-2 py-1 text-xs text-gray-500 bg-gray-100 rounded-full">
                                Conversation avec {selectedInternship.entreprise || 'l\'entreprise'}
                              </span>
                            </div>
                            {messages.map((msg) => (
                              <div 
                                key={msg.id} 
                                className={`p-3 rounded-lg max-w-[80%] ${
                                  msg.sender === 'student' 
                                    ? 'ml-auto bg-blue-100 text-blue-900' 
                                    : 'mr-auto bg-white border border-gray-200 text-gray-900'
                                }`}
                              >
                                <p className="text-sm">{msg.text}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                  {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                  {msg.sender === 'student' ? ' • Vous' : ` • ${selectedInternship.entreprise || 'Entreprise'}`}
                                </p>
                              </div>
                            ))}
                          </>
                        ) : (
                          <div className="h-full flex flex-col items-center justify-center text-center text-gray-500">
                            <MessageSquare className="h-10 w-10 text-gray-300 mb-2" />
                            <p className="font-medium">Aucun message échangé</p>
                            <p className="text-sm">Envoyez un message pour démarrer la conversation</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="relative">
                        <input
                          type="text"
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          placeholder={`Écrire un message à ${selectedInternship.entreprise || 'l\'entreprise'}...`}
                          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                        />
                        <button
                          onClick={handleSendMessage}
                          disabled={!newMessage.trim()}
                          className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full ${
                            newMessage.trim() 
                              ? 'text-white bg-blue-600 hover:bg-blue-700' 
                              : 'text-gray-400 bg-gray-100 cursor-not-allowed'
                          }`}
                        >
                          <Send className="h-5 w-5" />
                        </button>
                      </div>
                      
                      <p className="mt-2 text-xs text-gray-500 text-center">
                        Vos messages sont privés et sécurisés
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentInternship;