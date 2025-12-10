import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { 
  MessageSquare, Calendar, Building, MapPin, Send, User, Briefcase, 
  Clock, Mail, Phone, FileText, Award, DollarSign, CheckCircle2,
  Info, Download, Eye, Star, Target, AlertCircle, X
} from 'lucide-react';

const StagesEnCours = () => {
  const { user } = useAuth();
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedStage, setSelectedStage] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [activeTab, setActiveTab] = useState('chat');
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  useEffect(() => {
    const fetchStages = async () => {
      try {
        if (!user || !user.accountId) {
          throw new Error('Utilisateur non connecté');
        }
        
        const response = await axios.get(`/api/candidature/entreprise/${user.accountId}`);
        const stagesValides = response.data.filter(candidature => candidature.validate === true);
        
        setStages(stagesValides);
        setLoading(false);
      } catch (err) {
        console.error('Erreur lors du chargement des stages:', err);
        setError('Erreur lors du chargement des stages en cours');
        setLoading(false);
      }
    };

    if (user && user.accountId) {
      fetchStages();
    }
  }, [user]);

  const handleStageSelect = (stage) => {
    setSelectedStage(stage);
    loadMessages(stage.id);
    setActiveTab('chat');
  };

  const loadMessages = async (stageId) => {
    setMessages([]);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedStage) return;

    try {
      setNewMessage('');
      loadMessages(selectedStage.id);
    } catch (err) {
      console.error('Erreur lors de l\'envoi du message:', err);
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
      link.setAttribute('download', `CV_${selectedStage.etudiantNom}_${selectedStage.etudiantPrenom}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error('Erreur lors du téléchargement du CV:', err);
      alert('Erreur lors du téléchargement du CV');
    }
  };

  const calculateStageDuration = (startDate) => {
    const start = new Date(startDate);
    const now = new Date();
    const diffTime = Math.abs(now - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 7) return `${diffDays} jour${diffDays > 1 ? 's' : ''}`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} semaine${Math.floor(diffDays / 7) > 1 ? 's' : ''}`;
    return `${Math.floor(diffDays / 30)} mois`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Chargement des stages...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-6 flex items-center gap-4">
          <AlertCircle className="h-8 w-8 text-red-500" />
          <div>
            <h3 className="font-semibold text-red-800">Erreur</h3>
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* En-tête avec statistiques */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                Gestion des Stages
              </h1>
              <p className="text-gray-600">Suivez vos stagiaires en temps réel</p>
            </div>
            <div className="bg-white rounded-2xl shadow-lg px-6 py-4 border-2 border-blue-100">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-purple-500 p-3 rounded-xl">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Stagiaires actifs</p>
                  <p className="text-3xl font-bold text-gray-900">{stages.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Cartes statistiques */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <Briefcase className="h-8 w-8 opacity-80" />
                <span className="text-3xl font-bold">{stages.length}</span>
              </div>
              <p className="font-semibold">Stages en cours</p>
              <p className="text-sm text-blue-100 mt-1">Actuellement actifs</p>
            </div>

            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle2 className="h-8 w-8 opacity-80" />
                <span className="text-3xl font-bold">{stages.length}</span>
              </div>
              <p className="font-semibold">Candidatures validées</p>
              <p className="text-sm text-green-100 mt-1">Taux: 100%</p>
            </div>

            <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <MessageSquare className="h-8 w-8 opacity-80" />
                <span className="text-3xl font-bold">0</span>
              </div>
              <p className="font-semibold">Messages</p>
              <p className="text-sm text-purple-100 mt-1">Non lus</p>
            </div>

            <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-lg p-6 text-white">
              <div className="flex items-center justify-between mb-4">
                <Star className="h-8 w-8 opacity-80" />
                <span className="text-3xl font-bold">4.8</span>
              </div>
              <p className="font-semibold">Satisfaction moyenne</p>
              <p className="text-sm text-orange-100 mt-1">Sur 5 étoiles</p>
            </div>
          </div>
        </div>

        {stages.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-xl p-16 text-center border-2 border-dashed border-gray-300">
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full p-8 inline-block mb-6">
              <Calendar className="h-20 w-20 text-blue-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Aucun stage en cours</h2>
            <p className="text-gray-500 text-lg max-w-md mx-auto">
              Les stages acceptés apparaîtront ici. Consultez vos candidatures pour en valider.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Liste des stages */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white">
                  <h2 className="font-bold text-xl flex items-center gap-3">
                    <Briefcase className="h-6 w-6" />
                    Mes Stagiaires ({stages.length})
                  </h2>
                  <p className="text-blue-100 text-sm mt-1">Cliquez pour voir les détails</p>
                </div>
                
                <div className="p-4 space-y-3 max-h-[calc(100vh-400px)] overflow-y-auto">
                  {stages.map((stage) => {
                    const duration = calculateStageDuration(stage.createdAt);
                    
                    return (
                      <div
                        key={stage.id}
                        onClick={() => handleStageSelect(stage)}
                        className={`rounded-xl p-5 cursor-pointer transition-all duration-300 border-2 ${
                          selectedStage?.id === stage.id
                            ? 'border-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg scale-105'
                            : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-md'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-xl ${
                            selectedStage?.id === stage.id
                              ? 'bg-gradient-to-br from-blue-500 to-purple-500'
                              : 'bg-gradient-to-br from-gray-100 to-gray-200'
                          }`}>
                            <User className={`h-6 w-6 ${
                              selectedStage?.id === stage.id
                                ? 'text-white'
                                : 'text-gray-600'
                            }`} />
                          </div>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-bold text-gray-900">
                                {stage.etudiantPrenom} {stage.etudiantNom}
                              </h3>
                              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                                Actif
                              </span>
                            </div>
                            
                            <p className="text-sm text-gray-600 font-medium mb-3 line-clamp-2">
                              {stage.offerTitle}
                            </p>
                            
                            <div className="flex items-center gap-3 text-xs">
                              <span className="flex items-center gap-1 text-gray-500">
                                <Clock className="h-3 w-3" />
                                {duration}
                              </span>
                              <span className="flex items-center gap-1 text-gray-500">
                                <Calendar className="h-3 w-3" />
                                {new Date(stage.createdAt).toLocaleDateString('fr-FR', {
                                  day: 'numeric',
                                  month: 'short'
                                })}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Zone principale */}
            <div className="lg:col-span-8">
              {selectedStage ? (
                <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 flex flex-col h-[calc(100vh-250px)]">
                  {/* En-tête */}
                  <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 p-6 text-white">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                          <User className="h-8 w-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h2 className="font-bold text-2xl mb-1">
                            {selectedStage.etudiantPrenom} {selectedStage.etudiantNom}
                          </h2>
                          <p className="text-blue-100 flex items-center gap-2 mb-3">
                            <Briefcase className="h-4 w-4" />
                            {selectedStage.offerTitle}
                          </p>
                          <div className="flex items-center gap-4 flex-wrap">
                            <a 
                              href={`mailto:${selectedStage.etudiantEmail}`}
                              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 transition-all"
                            >
                              <Mail className="h-4 w-4" />
                              {selectedStage.etudiantEmail}
                            </a>
                            {selectedStage.ville && (
                              <span className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg text-sm flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                {selectedStage.ville}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => setShowDetailsModal(true)}
                        className="bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 py-2 rounded-xl flex items-center gap-2 transition-all font-medium"
                      >
                        <Eye className="h-5 w-5" />
                        Voir détails
                      </button>
                    </div>

                    {/* Onglets */}
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={() => setActiveTab('chat')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                          activeTab === 'chat'
                            ? 'bg-white text-blue-600 shadow-lg'
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        <MessageSquare className="h-4 w-4" />
                        Messagerie
                      </button>
                      <button
                        onClick={() => setActiveTab('documents')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                          activeTab === 'documents'
                            ? 'bg-white text-blue-600 shadow-lg'
                            : 'bg-white/20 text-white hover:bg-white/30'
                        }`}
                      >
                        <FileText className="h-4 w-4" />
                        Documents
                      </button>
                    </div>
                  </div>

                  {/* Contenu selon l'onglet */}
                  <div className="flex-1 overflow-y-auto">
                    {activeTab === 'chat' && (
                      <>
                        <div className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 min-h-full">
                          {messages.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-gray-500 py-12">
                              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full p-8 mb-6">
                                <MessageSquare className="h-16 w-16 text-blue-500" />
                              </div>
                              <p className="text-xl font-semibold mb-2">Aucun message</p>
                              <p className="text-sm text-center max-w-md text-gray-600">
                                Commencez la conversation avec {selectedStage.etudiantPrenom} pour le suivi du stage
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-4">
                              {messages.map((msg, index) => (
                                <div
                                  key={index}
                                  className={`flex ${msg.fromEntreprise ? 'justify-end' : 'justify-start'}`}
                                >
                                  <div
                                    className={`max-w-md px-5 py-3 rounded-2xl shadow-md ${
                                      msg.fromEntreprise
                                        ? 'bg-gradient-to-br from-blue-500 to-purple-500 text-white'
                                        : 'bg-white text-gray-800 border border-gray-200'
                                    }`}
                                  >
                                    <p className="leading-relaxed">{msg.content}</p>
                                    <p className={`text-xs mt-2 ${
                                      msg.fromEntreprise ? 'text-blue-100' : 'text-gray-500'
                                    }`}>
                                      {new Date(msg.timestamp).toLocaleTimeString('fr-FR', {
                                        hour: '2-digit',
                                        minute: '2-digit'
                                      })}
                                    </p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Formulaire d'envoi */}
                        <div className="border-t border-gray-200 p-4 bg-white">
                          <form onSubmit={handleSendMessage} className="flex gap-3">
                            <input
                              type="text"
                              value={newMessage}
                              onChange={(e) => setNewMessage(e.target.value)}
                              placeholder="Écrivez votre message..."
                              className="flex-1 border-2 border-gray-300 rounded-xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <button
                              type="submit"
                              disabled={!newMessage.trim()}
                              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-medium shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                              <Send className="h-5 w-5" />
                              Envoyer
                            </button>
                          </form>
                        </div>
                      </>
                    )}

                    {activeTab === 'documents' && (
                      <div className="p-6 space-y-4">
                        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-100">
                          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <FileText className="h-5 w-5 text-blue-600" />
                            Documents disponibles
                          </h3>
                          
                          {selectedStage.cvPath && (
                            <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                  <div className="bg-gradient-to-br from-red-500 to-pink-500 p-4 rounded-xl">
                                    <FileText className="h-8 w-8 text-white" />
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-gray-900 text-lg">Curriculum Vitae</h4>
                                    <p className="text-sm text-gray-500 mt-1">
                                      CV de {selectedStage.etudiantPrenom} {selectedStage.etudiantNom}
                                    </p>
                                  </div>
                                </div>
                                <button
                                  onClick={() => downloadCV(selectedStage.id)}
                                  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all font-medium shadow-lg flex items-center gap-2"
                                >
                                  <Download className="h-5 w-5" />
                                  Télécharger
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-xl border-2 border-gray-100 h-[calc(100vh-250px)] flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-full p-8 inline-block mb-6">
                      <Eye className="h-16 w-16 text-blue-500" />
                    </div>
                    <p className="text-2xl font-bold text-gray-900 mb-2">Sélectionnez un stagiaire</p>
                    <p className="text-gray-600">Choisissez un stage dans la liste pour voir tous les détails</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Modal de détails (comme dans l'image) */}
        {showDetailsModal && selectedStage && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white flex items-center justify-between rounded-t-2xl">
                <h2 className="text-2xl font-bold">{selectedStage.offerTitle}</h2>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="bg-white/20 hover:bg-white/30 p-2 rounded-lg transition-all"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                {/* Entreprise */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
                  <div className="flex items-center gap-3 mb-3">
                    <Building className="h-5 w-5 text-blue-600" />
                    <h3 className="font-bold text-gray-900">Entreprise</h3>
                  </div>
                  <p className="text-gray-700">{selectedStage.entreprise || 'Entreprise non spécifiée'}</p>
                </div>

                {/* Lieu */}
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                  <div className="flex items-center gap-3 mb-3">
                    <MapPin className="h-5 w-5 text-green-600" />
                    <h3 className="font-bold text-gray-900">Lieu</h3>
                  </div>
                  <p className="text-gray-700">{selectedStage.ville || 'casablanca'}</p>
                </div>

                {/* Durée */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                  <div className="flex items-center gap-3 mb-3">
                    <Clock className="h-5 w-5 text-purple-600" />
                    <h3 className="font-bold text-gray-900">Durée</h3>
                  </div>
                  <p className="text-gray-700">{selectedStage.duree || '2 mois'}</p>
                </div>

                {/* Rémunération */}
                <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-200">
                  <div className="flex items-center gap-3 mb-3">
                    <DollarSign className="h-5 w-5 text-yellow-600" />
                    <h3 className="font-bold text-gray-900">Rémunération</h3>
                  </div>
                  <p className="text-gray-700">{selectedStage.remuneration || '1500 MAD'}</p>
                </div>

                {/* Date de début */}
                <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-4 border border-indigo-200">
                  <div className="flex items-center gap-3 mb-3">
                    <Calendar className="h-5 w-5 text-indigo-600" />
                    <h3 className="font-bold text-gray-900">Date de début</h3>
                  </div>
                  <p className="text-gray-700">
                    {new Date(selectedStage.createdAt).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: '2-digit',
                      year: 'numeric'
                    })}
                  </p>
                </div>

                {/* Type de stage */}
                <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-xl p-4 border border-pink-200">
                  <div className="flex items-center gap-3 mb-3">
                    <Briefcase className="h-5 w-5 text-pink-600" />
                    <h3 className="font-bold text-gray-900">Type de stage</h3>
                  </div>
                  <p className="text-gray-700">{selectedStage.typeStage || 'Stage obligatoire'}</p>
                </div>

                {/* Description du poste */}
                {selectedStage.offerDescription && (
                  <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-4 border border-gray-200">
                    <div className="flex items-center gap-3 mb-3">
                      <FileText className="h-5 w-5 text-gray-600" />
                      <h3 className="font-bold text-gray-900">Description du poste</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{selectedStage.offerDescription}</p>
                  </div>
                )}

                {/* Compétences requises */}
                {selectedStage.message && (
                  <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-4 border border-teal-200">
                    <div className="flex items-center gap-3 mb-3">
                      <Award className="h-5 w-5 text-teal-600" />
                      <h3 className="font-bold text-gray-900">Compétences requises / Message</h3>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{selectedStage.message}</p>
                  </div>
                )}

                {/* Contact */}
                <div className="bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-4 border border-violet-200">
                  <div className="flex items-center gap-3 mb-3">
                    <User className="h-5 w-5 text-violet-600" />
                    <h3 className="font-bold text-gray-900">Contact</h3>
                  </div>
                  <div className="space-y-2">
                    <p className="text-gray-700 font-medium">{selectedStage.entreprise || 'Entreprise non spécifiée'}</p>
                    <a href={`mailto:${selectedStage.emailContact}`} className="text-blue-600 hover:underline flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {selectedStage.emailContact || 'Non disponible'}
                    </a>
                    {selectedStage.telephone && (
                      <p className="text-gray-700 flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        {selectedStage.telephone}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StagesEnCours;