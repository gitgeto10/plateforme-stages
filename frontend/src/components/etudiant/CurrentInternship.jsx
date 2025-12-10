import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Building2, MapPin, MessageSquare, Send, Briefcase, Phone, Mail, FileText, Coins, Download, ExternalLink, BadgeCheck, Clock as ClockIcon, User, Calendar } from 'lucide-react';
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
    const savedConversations = localStorage.getItem('stageConversations');
    if (savedConversations) {
      setConversations(JSON.parse(savedConversations));
    }
  }, []);
  
  useEffect(() => {
    localStorage.setItem('stageConversations', JSON.stringify(conversations));
  }, [conversations]);

  const fetchInternships = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/candidature/etudiant/${user.accountId}/stages`);
      
      const detailedInternships = await Promise.all(
        response.data.map(async (internship) => {
          try {
            const detailsResponse = await axios.get(`/api/candidature/mes/${user.accountId}`);
            const matchingCandidature = detailsResponse.data.find(
              (cand) => cand.id === internship.id
            );
            return { ...internship, ...matchingCandidature };
          } catch (err) {
            return internship;
          }
        })
      );
      
      setInternships(detailedInternships);
      
      if (detailedInternships.length > 0) {
        setSelectedInternship(detailedInternships[0]);
        setMessages(conversations[detailedInternships[0].id] || []);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('Erreur:', error);
      setError('Erreur lors du chargement des stages.');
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
      console.error('Erreur:', error);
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
    
    setMessages(prev => [...prev, newMsg]);
    setConversations(prev => ({
      ...prev,
      [selectedInternship.id]: [...(prev[selectedInternship.id] || []), newMsg]
    }));
    
    setNewMessage('');
    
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
      
      setMessages(prev => [...prev, responseMsg]);
      setConversations(prev => ({
        ...prev,
        [selectedInternship.id]: [...(prev[selectedInternship.id] || []), responseMsg]
      }));
    }, 1000);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-600 font-medium mt-4">Chargement de vos stages...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gradient-to-r from-red-50 to-rose-50 border-l-4 border-red-500 p-6 rounded-r-2xl">
        <div className="flex items-start">
          <div className="bg-red-100 p-2 rounded-lg">
            <svg className="h-6 w-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <p className="ml-4 text-sm font-medium text-red-800">{error}</p>
        </div>
      </div>
    );
  }

  if (internships.length === 0) {
    return (
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-lg p-12 text-center border border-blue-100">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-6 shadow-lg">
          <Briefcase className="h-12 w-12 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">Aucun stage en cours</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Vous n'avez pas encore de stage validé. Consultez les offres disponibles pour postuler.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* En-tête avec gradient */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-8 shadow-xl">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold text-white mb-3">Mes Stages Validés</h1>
          <p className="text-indigo-100 text-lg">Consultez vos stages et communiquez avec les entreprises</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Liste des stages avec design moderne */}
        <div className="w-full lg:w-1/3 space-y-4">
          {internships.map((internship) => (
            <div 
              key={internship.id}
              className={`group bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 cursor-pointer overflow-hidden ${
                selectedInternship?.id === internship.id 
                  ? 'ring-4 ring-indigo-500 border-indigo-300 shadow-2xl scale-105' 
                  : 'border-gray-100 hover:border-indigo-200 hover:shadow-xl hover:scale-102'
              }`}
              onClick={() => {
                setSelectedInternship(internship);
                setMessages(conversations[internship.id] || []);
              }}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                      {internship.offerTitle || 'Stage sans titre'}
                    </h3>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Building2 className="h-4 w-4 mr-2 text-indigo-500" />
                      <span className="truncate font-medium">{internship.entreprise || 'Entreprise non spécifiée'}</span>
                    </div>
                  </div>
                  <div className="ml-3 bg-gradient-to-br from-emerald-400 to-emerald-600 p-2 rounded-xl shadow-lg">
                    <BadgeCheck className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow">
                    {internship.typeStage || 'Type non spécifié'}
                  </span>
                  {internship.duree && (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow">
                      <ClockIcon className="mr-1.5 h-3.5 w-3.5" />
                      {internship.duree}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-lg">
                  <MapPin className="h-3.5 w-3.5 mr-1.5 text-gray-400" />
                  <span className="truncate">{internship.ville || 'Lieu non spécifié'}</span>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 px-6 py-3 border-t border-emerald-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-600 font-medium">Début: {new Date().toLocaleDateString('fr-FR')}</span>
                  <span className="inline-flex items-center text-emerald-700 font-bold">
                    <BadgeCheck className="mr-1.5 h-4 w-4" />
                    Validé
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Détails du stage avec design amélioré */}
        <div className="flex-1">
          {selectedInternship && (
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              {/* En-tête avec gradient */}
              <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 px-8 py-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-2xl font-bold text-white">
                        {selectedInternship.offerTitle || 'Détails du stage'}
                      </h2>
                      <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-white/20 text-white backdrop-blur-sm border border-white/30">
                        <BadgeCheck className="mr-1.5 h-4 w-4" />
                        Stage validé
                      </span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-indigo-100">
                      <div className="flex items-center">
                        <Building2 className="h-4 w-4 mr-1.5" />
                        <span className="font-medium">{selectedInternship.entreprise || 'Entreprise'}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-1.5" />
                        <span>{selectedInternship.ville || 'Lieu'}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    {selectedInternship.cvPath && (
                      <button 
                        onClick={() => downloadCV(selectedInternship.cvPath)}
                        className="inline-flex items-center px-4 py-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white text-sm font-medium rounded-xl transition-all"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        CV
                      </button>
                    )}
                    <a 
                      href={`/offres/${selectedInternship.offerId}`}
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2.5 bg-white hover:bg-gray-50 text-indigo-600 text-sm font-medium rounded-xl transition-all shadow-lg"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Voir l'offre
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Contenu principal */}
              <div className="p-8">
                <div className="space-y-8">
                  {/* Description */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                      <FileText className="h-6 w-6 mr-3 text-indigo-600" />
                      Description du poste
                    </h3>
                    <div className="prose max-w-none">
                      {selectedInternship.offerDescription ? (
                        <p className="text-gray-700 leading-relaxed">{selectedInternship.offerDescription}</p>
                      ) : (
                        <p className="text-gray-400 italic">Aucune description disponible.</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Détails du stage */}
                    <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <Briefcase className="h-5 w-5 mr-2 text-purple-600" />
                        Détails du stage
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl shadow-lg">
                            <Briefcase className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Type de stage</p>
                            <p className="text-sm font-bold text-gray-900">{selectedInternship.typeStage || 'Non spécifié'}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-4">
                          <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-3 rounded-xl shadow-lg">
                            <Coins className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Rémunération</p>
                            <p className="text-sm font-bold text-gray-900">{selectedInternship.remuneration || 'Non spécifiée'}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-4">
                          <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl shadow-lg">
                            <ClockIcon className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Durée</p>
                            <p className="text-sm font-bold text-gray-900">{selectedInternship.duree || 'Non spécifiée'}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Contact */}
                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 border border-blue-100">
                      <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                        <User className="h-5 w-5 mr-2 text-blue-600" />
                        Contact
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 p-3 rounded-xl shadow-lg">
                            <Building2 className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Entreprise</p>
                            <p className="text-sm font-bold text-gray-900">{selectedInternship.entreprise || 'Non spécifiée'}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start gap-4">
                          <div className="bg-gradient-to-br from-pink-500 to-pink-600 p-3 rounded-xl shadow-lg">
                            <Mail className="h-5 w-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Email</p>
                            <a 
                              href={`mailto:${selectedInternship.emailContact || ''}`}
                              className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline break-all"
                            >
                              {selectedInternship.emailContact || 'Non disponible'}
                            </a>
                          </div>
                        </div>
                        
                        {selectedInternship.telephone && (
                          <div className="flex items-start gap-4">
                            <div className="bg-gradient-to-br from-teal-500 to-teal-600 p-3 rounded-xl shadow-lg">
                              <Phone className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1">
                              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Téléphone</p>
                              <a 
                                href={`tel:${selectedInternship.telephone}`}
                                className="text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline"
                              >
                                {selectedInternship.telephone}
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Messagerie avec design moderne */}
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center">
                        <MessageSquare className="h-5 w-5 mr-2 text-indigo-600" />
                        Messagerie avec {selectedInternship.entreprise || 'l\'entreprise'}
                      </h3>
                      <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg">
                        <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
                        En ligne
                      </span>
                    </div>
                    
                    <div className="bg-white rounded-2xl border-2 border-gray-200 p-6 h-80 overflow-y-auto mb-4 space-y-4 shadow-inner">
                      {messages.length > 0 ? (
                        <>
                          <div className="text-center">
                            <span className="inline-block px-4 py-2 text-xs font-medium text-gray-500 bg-gray-100 rounded-full shadow-sm">
                              Conversation avec {selectedInternship.entreprise || 'l\'entreprise'}
                            </span>
                          </div>
                          {messages.map((msg) => (
                            <div 
                              key={msg.id} 
                              className={`flex ${msg.sender === 'student' ? 'justify-end' : 'justify-start'}`}
                            >
                              <div className={`max-w-[75%] ${
                                msg.sender === 'student' 
                                  ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 text-white shadow-lg' 
                                  : 'bg-white text-gray-900 border-2 border-gray-200 shadow-md'
                              } rounded-2xl p-4`}>
                                <p className="text-sm leading-relaxed">{msg.text}</p>
                                <p className={`text-xs mt-2 ${
                                  msg.sender === 'student' ? 'text-indigo-100' : 'text-gray-500'
                                }`}>
                                  {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                  {msg.sender === 'student' ? ' • Vous' : ` • ${selectedInternship.entreprise || 'Entreprise'}`}
                                </p>
                              </div>
                            </div>
                          ))}
                        </>
                      ) : (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                          <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-6 rounded-full mb-4">
                            <MessageSquare className="h-12 w-12 text-gray-400" />
                          </div>
                          <p className="font-bold text-gray-900 mb-2">Aucun message échangé</p>
                          <p className="text-sm text-gray-500">Envoyez un message pour démarrer la conversation</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="relative">
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder={`Écrire à ${selectedInternship.entreprise || 'l\'entreprise'}...`}
                        className="w-full px-6 py-4 pr-14 bg-white border-2 border-gray-300 rounded-2xl shadow-sm focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className={`absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-xl transition-all shadow-lg ${
                          newMessage.trim() 
                            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white' 
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        <Send className="h-5 w-5" />
                      </button>
                    </div>
                    
                    <p className="mt-3 text-xs text-center text-gray-500 flex items-center justify-center gap-2">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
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
  );
};

export default CurrentInternship;