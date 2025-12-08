import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Briefcase, Calendar, Mail, Phone, MessageSquare, Send, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const StagesEnCours = () => {
  const { user } = useAuth();
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStage, setSelectedStage] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [conversations, setConversations] = useState({});

  // Charger les conversations depuis le stockage local au chargement
  useEffect(() => {
    const savedConversations = localStorage.getItem('stageConversations');
    if (savedConversations) {
      setConversations(JSON.parse(savedConversations));
    }
  }, []);
  
  // Sauvegarder les conversations dans le stockage local à chaque mise à jour
  useEffect(() => {
    localStorage.setItem('stageConversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    const fetchStages = async () => {
      try {
        if (!user || !user.accountId) {
          throw new Error('Utilisateur non connecté ou ID de compte manquant');
        }
        console.log('Chargement des stages pour le compte:', user.accountId);
        const response = await axios.get(`/api/entreprise/stages`);
        console.log('Réponse brute des stages:', response);
        console.log('Données des stages:', response.data);
        
        // Vérification de la structure des données
        if (response.data && Array.isArray(response.data)) {
          console.log('Nombre de stages reçus:', response.data.length);
          if (response.data.length > 0) {
            console.log('Exemple de stage reçu:', JSON.stringify(response.data[0], null, 2));
          }
        }
        
        setStages(response.data || []);
        setLoading(false);
      } catch (err) {
        console.error('Erreur lors du chargement des stages:', err);
        setError(`Erreur lors du chargement des stages en cours: ${err.message}`);
        setLoading(false);
      }
    };

    if (user && user.accountId) {
      fetchStages();
    }
  }, [user, user?.accountId]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedStage) {
      console.log('Message vide ou pas de stage sélectionné');
      return;
    }

    console.log('Envoi d\'un nouveau message pour le stage:', selectedStage.id);
    
    const newMsg = {
      id: Date.now(),
      text: newMessage,
      sender: 'company',
      timestamp: new Date().toISOString(),
      stageId: selectedStage.id,
      senderName: 'Vous',
      receiverName: `${selectedStage.etudiant?.prenom} ${selectedStage.etudiant?.nom || 'Étudiant'}`
    };
    
    console.log('Nouveau message créé:', newMsg);
    
    // Mettre à jour les messages affichés
    setMessages(prev => {
      const updatedMessages = [...prev, newMsg];
      console.log('Messages après ajout:', updatedMessages);
      return updatedMessages;
    });
    
    // Mettre à jour le stockage des conversations
    setConversations(prev => {
      const updatedConversations = {
        ...prev,
        [selectedStage.id]: [...(prev[selectedStage.id] || []), newMsg]
      };
      console.log('Conversations mises à jour:', updatedConversations);
      return updatedConversations;
    });
    
    // Réinitialiser le champ de saisie
    setNewMessage('');
    
    // Simuler une réponse automatique de l'étudiant après un court délai
    setTimeout(() => {
      const responseMsg = {
        id: Date.now() + 1,
        text: `Merci pour votre message. Je vous répondrai dès que possible.`,
        sender: 'student',
        timestamp: new Date().toISOString(),
        stageId: selectedStage.id,
        senderName: `${selectedStage.etudiant?.prenom || 'Étudiant'}`,
        receiverName: 'Vous'
      };
      
      // Mettre à jour les messages affichés avec la réponse
      setMessages(prev => [...prev, responseMsg]);
      
      // Mettre à jour le stockage des conversations
      setConversations(prev => ({
        ...prev,
        [selectedStage.id]: [...(prev[selectedStage.id] || []), responseMsg]
      }));
    }, 1500);
    
    console.log('Message envoyé à l\'étudiant:', {
      stageId: selectedStage.id,
      message: newMessage,
      date: new Date().toLocaleString()
    });
  };

  // Charger les messages du stage sélectionné
  useEffect(() => {
    console.log('Chargement des messages pour le stage:', selectedStage?.id);
    console.log('Conversations disponibles:', conversations);
    
    if (selectedStage) {
      // S'assurer que les conversations sont bien un objet
      if (typeof conversations !== 'object' || conversations === null) {
        console.log('Conversations n\'est pas un objet, initialisation...');
        setConversations({});
        setMessages([]);
        return;
      }
      
      // Vérifier que selectedStage.id existe et est valide
      if (!selectedStage.id) {
        console.error('ID de stage manquant ou invalide:', selectedStage);
        return;
      }
      
      const stageMessages = conversations[selectedStage.id] || [];
      console.log('Messages chargés pour ce stage:', stageMessages);
      
      // Vérifier que stageMessages est un tableau
      if (!Array.isArray(stageMessages)) {
        console.error('Les messages ne sont pas un tableau:', stageMessages);
        setMessages([]);
        return;
      }
      
      setMessages(stageMessages);
    } else {
      console.log('Aucun stage sélectionné, vidage des messages');
      setMessages([]);
    }
  }, [selectedStage, conversations]);

  if (loading) return (
    <div className="flex flex-col items-center justify-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
      <p className="text-gray-600">Chargement de vos stages en cours...</p>
    </div>
  );
  
  if (error) return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 my-4">
      <div className="flex">
        <div className="flex-shrink-0">
          <svg className="h-5 w-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        </div>
        <div className="ml-3">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">Stages en cours</h1>
      
      {/* Modal de messagerie */}
      {selectedStage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[80vh] flex flex-col shadow-xl">
            <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-lg">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {selectedStage.etudiant?.prenom} {selectedStage.etudiant?.nom || 'Étudiant'}
                </h3>
                <p className="text-sm text-gray-500">
                  {selectedStage.offerTitle || 'Stage'}
                </p>
              </div>
              <button 
                onClick={() => setSelectedStage(null)}
                className="text-gray-500 hover:text-gray-700 p-1 hover:bg-gray-100 rounded-full"
                aria-label="Fermer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
              {messages && messages.length > 0 ? (
                <div className="space-y-3">
                  <div className="text-center mb-4">
                    <span className="inline-block px-3 py-1 text-xs text-gray-500 bg-white rounded-full border border-gray-200">
                      Conversation avec {selectedStage.etudiant?.prenom || 'l\'étudiant'}
                    </span>
                  </div>
                  {messages.map((msg, index) => {
                    console.log(`Rendu du message ${index}:`, msg);
                    return (
                      <div 
                        key={msg.id || index}
                        className={`p-3 rounded-lg max-w-[80%] ${
                          msg.sender === 'company' 
                            ? 'ml-auto bg-blue-100 text-blue-900' 
                            : 'mr-auto bg-white border border-gray-200 text-gray-900'
                        }`}
                      >
                        <p className="text-sm break-words">{msg.text}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : 'Maintenant'}
                          {msg.sender === 'company' ? ' • Vous' : ` • ${selectedStage.etudiant?.prenom || 'Étudiant'}`}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-8">
                  <MessageSquare className="h-10 w-10 text-gray-300 mb-2" />
                  <p className="font-medium">Aucun message échangé</p>
                  <p className="text-sm">Envoyez un message pour démarrer la conversation</p>
                </div>
              )}
            </div>
            
            <div className="p-4 border-t bg-white rounded-b-lg">
              <div className="relative">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={`Écrire un message à ${selectedStage.etudiant?.prenom || 'l\'étudiant'}...`}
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
                  aria-label="Envoyer le message"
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
      )}
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stages.map((stage, index) => (
          <div key={index} className="border rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <User className="h-6 w-6 text-blue-600" />
              </div>
              <button
                onClick={() => {
                  setSelectedStage(stage);
                  // Charger les messages de la conversation
                  setMessages(conversations[stage.id] || []);
                }}
                className="ml-auto p-2 text-blue-600 hover:bg-blue-50 rounded-full"
                title="Envoyer un message"
              >
                <MessageSquare size={18} />
              </button>
              <div>
                <h2 className="text-xl font-semibold">
                  {stage.etudiant?.nom} {stage.etudiant?.prenom}
                </h2>
                <p className="text-gray-600">{stage.offre?.titre}</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center">
                <Mail className="h-4 w-4 text-gray-500 mr-2" />
                <a href={`mailto:${stage.etudiant?.email}`} className="hover:text-blue-600">
                  {stage.etudiant?.email}
                </a>
              </div>
              
              <div className="flex items-center">
                <Phone className="h-4 w-4 text-gray-500 mr-2" />
                <a href={`tel:${stage.etudiant?.telephone}`} className="hover:text-blue-600">
                  {stage.etudiant?.telephone || 'Non renseigné'}
                </a>
              </div>
              
              <div className="flex items-center">
                <Briefcase className="h-4 w-4 text-gray-500 mr-2" />
                <span>{stage.offre?.filiere || 'Non spécifié'}</span>
              </div>
              
              <div className="flex items-center">
                <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                <span>Durée: {stage.offre?.duree || 'Non spécifiée'}</span>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t">
              <h3 className="font-medium mb-2">Progression</h3>
              <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  className="bg-blue-600 h-2.5 rounded-full" 
                  style={{ width: `${stage.progression || 0}%` }}
                ></div>
              </div>
              <p className="text-right text-sm text-gray-500 mt-1">
                {stage.progression || 0}% complété
              </p>
            </div>
          </div>
        ))}
        
        {stages.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-500">
            <p>Aucun stagiaire en cours pour le moment</p>
            <p className="text-sm mt-2">
              Les candidats acceptés apparaîtront ici
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StagesEnCours;
