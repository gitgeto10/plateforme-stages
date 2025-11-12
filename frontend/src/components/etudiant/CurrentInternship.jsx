import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Building2, Calendar, MapPin, User, MessageSquare, Send, Briefcase, Clock } from 'lucide-react'

const CurrentInternship = () => {
  const [internship, setInternship] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInternship()
  }, [])

  const fetchInternship = async () => {
    try {
      // Replace with actual API call
      // const response = await axios.get('/api/etudiant/stage')
      // setInternship(response.data)
      
      // Mock data - Si pas de stage en cours, internship sera null
      const mockInternship = {
        id: 1,
        offre: {
          titre: 'Data Analyst',
          entreprise: 'DataSolutions',
          secteur: 'Technologie'
        },
        entrepriseContact: {
          nom: 'Alami',
          prenom: 'Hassan',
          email: 'hassan.alami@datasolutions.com',
          telephone: '+212 6XX XXX XXX'
        },
        dateDebut: '2024-02-01',
        dateFin: '2024-07-31',
        ville: 'Marrakech',
        adresse: 'Avenue Mohammed V, Marrakech',
        statut: 'En cours',
        progression: 45,
        description: 'Analyse de données et création de rapports pour améliorer les décisions business.'
      }
      setInternship(mockInternship)
      
      if (mockInternship) {
        fetchMessages(mockInternship.id)
      }
      
      setLoading(false)
    } catch (error) {
      console.error('Error fetching internship:', error)
      setLoading(false)
    }
  }

  const fetchMessages = async (internshipId) => {
    try {
      // Replace with actual API call
      // const response = await axios.get(`/api/etudiant/stage/${internshipId}/messages`)
      // setMessages(response.data)
      
      // Mock data
      const mockMessages = [
        {
          id: 1,
          expediteur: 'entreprise',
          nom: 'Hassan Alami',
          contenu: 'Bienvenue dans notre équipe! N\'hésitez pas à poser des questions si vous en avez.',
          date: '2024-02-01T09:00:00'
        },
        {
          id: 2,
          expediteur: 'etudiant',
          contenu: 'Merci beaucoup! Je suis très content de commencer ce stage.',
          date: '2024-02-01T09:30:00'
        },
        {
          id: 3,
          expediteur: 'etudiant',
          contenu: 'J\'ai terminé la première phase du projet. Pourriez-vous me donner votre feedback?',
          date: '2024-02-15T14:30:00'
        },
        {
          id: 4,
          expediteur: 'entreprise',
          nom: 'Hassan Alami',
          contenu: 'Excellent travail! Quelques ajustements à faire sur la partie analyse. Je vous envoie mes commentaires détaillés par email.',
          date: '2024-02-15T16:15:00'
        }
      ]
      setMessages(mockMessages)
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    try {
      // await axios.post(`/api/etudiant/stage/${internship.id}/messages`, { contenu: newMessage })
      const newMsg = {
        id: messages.length + 1,
        expediteur: 'etudiant',
        contenu: newMessage,
        date: new Date().toISOString()
      }
      setMessages([...messages, newMsg])
      setNewMessage('')
    } catch (error) {
      console.error('Error sending message:', error)
      alert('Erreur lors de l\'envoi du message')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!internship) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mon stage</h1>
          <p className="text-gray-500 mt-1">Vous n'avez pas de stage en cours</p>
        </div>
        
        <div className="card text-center py-12">
          <Briefcase className="h-16 w-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-600 mb-2">Vous n'avez pas encore de stage actif</p>
          <p className="text-sm text-gray-500 mb-6">Consultez les offres disponibles et postulez pour démarrer votre stage</p>
          <a href="/etudiant/offres" className="btn-primary inline-flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Voir les offres
          </a>
        </div>
      </div>
    )
  }

  const progressPercentage = Math.round(
    ((new Date() - new Date(internship.dateDebut)) / 
    (new Date(internship.dateFin) - new Date(internship.dateDebut))) * 100
  )
  const daysRemaining = Math.ceil(
    (new Date(internship.dateFin) - new Date()) / (1000 * 60 * 60 * 24)
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mon stage en cours</h1>
        <p className="text-gray-500 mt-1">Suivez votre progression et communiquez avec l'entreprise</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Internship details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                <Building2 className="h-6 w-6 text-primary-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{internship.offre.titre}</h3>
                <p className="text-sm text-gray-600">{internship.offre.entreprise}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-gray-900 font-medium">{internship.ville}</p>
                  <p className="text-gray-600 text-xs">{internship.adresse}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">
                  {new Date(internship.dateDebut).toLocaleDateString('fr-FR')} - {new Date(internship.dateFin).toLocaleDateString('fr-FR')}
                </span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-gray-400" />
                <span className="text-gray-600">
                  {daysRemaining > 0 ? `${daysRemaining} jours restants` : 'Stage terminé'}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t">
              <p className="text-sm font-medium text-gray-700 mb-3">Description</p>
              <p className="text-sm text-gray-600">{internship.description}</p>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Progression</span>
                <span className="font-medium">{Math.min(progressPercentage, 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(progressPercentage, 100)}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Contact entreprise</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-gray-400" />
                <span className="text-sm text-gray-900">
                  {internship.entrepriseContact.prenom} {internship.entrepriseContact.nom}
                </span>
              </div>
              <div className="text-sm text-gray-600">
                <p>{internship.entrepriseContact.email}</p>
                <p>{internship.entrepriseContact.telephone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Chat interface */}
        <div className="lg:col-span-2">
          <div className="card h-[600px] flex flex-col">
            <div className="pb-4 border-b">
              <div className="flex items-center gap-3">
                <MessageSquare className="h-6 w-6 text-primary-600" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Communication avec l'entreprise</h3>
                  <p className="text-sm text-gray-600">Échangez avec votre superviseur de stage</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.expediteur === 'etudiant' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] rounded-lg p-3 ${
                      message.expediteur === 'etudiant'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    {message.expediteur === 'entreprise' && message.nom && (
                      <p className="text-xs font-medium mb-1 opacity-75">{message.nom}</p>
                    )}
                    <p className="text-sm">{message.contenu}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.expediteur === 'etudiant' ? 'text-primary-100' : 'text-gray-500'
                      }`}
                    >
                      {new Date(message.date).toLocaleString('fr-FR', {
                        day: '2-digit',
                        month: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="pt-4 border-t">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Écrivez votre message..."
                  className="input-field flex-1"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="btn-primary flex items-center gap-2"
                >
                  <Send className="h-5 w-5" />
                  Envoyer
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CurrentInternship
