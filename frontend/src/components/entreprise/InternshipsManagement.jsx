import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { MessageSquare, User, Calendar, Send } from 'lucide-react'

const InternshipsManagement = () => {
  const [internships, setInternships] = useState([])
  const [selectedInternship, setSelectedInternship] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInternships()
  }, [])

  const fetchInternships = async () => {
    try {
      // Plus tard : remplace par un vrai appel API
      // const response = await axios.get('/api/internships')
      // setInternships(response.data)

      // Mock data pour l’instant (car pas de tables “internship” en base)
      const mockInternships = [
        {
          id: 1,
          etudiant: {
            nom: 'Tazi',
            prenom: 'Youssef',
            email: 'youssef.tazi@email.com',
            filiere: 'Informatique',
            niveau: 'Master 1'
          },
          offre: { titre: 'Data Analyst' },
          dateDebut: '2024-02-01',
          dateFin: '2024-07-31',
          statut: 'En cours',
          progression: 45
        },
        {
          id: 2,
          etudiant: {
            nom: 'Bennani',
            prenom: 'Fatima',
            email: 'fatima.bennani@email.com',
            filiere: 'Design',
            niveau: 'Master 2'
          },
          offre: { titre: 'Designer UI/UX' },
          dateDebut: '2024-01-15',
          dateFin: '2024-06-15',
          statut: 'En cours',
          progression: 60
        },
        {
          id: 3,
          etudiant: {
            nom: 'Alami',
            prenom: 'Karim',
            email: 'karim.alami@email.com',
            filiere: 'Management',
            niveau: 'Licence 3'
          },
          offre: { titre: 'Assistant Marketing' },
          dateDebut: '2024-01-01',
          dateFin: '2024-04-30',
          statut: 'En cours',
          progression: 75
        }
      ]
      setInternships(mockInternships)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching internships:', error)
      setLoading(false)
    }
  }

  const fetchMessages = async (internshipId) => {
    try {
      // Plus tard : remplace par un vrai appel API
      // const response = await axios.get(`/api/internships/${internshipId}/messages`)
      // setMessages(response.data)

      // Mock data
      const mockMessages = [
        {
          id: 1,
          expediteur: 'etudiant',
          contenu:
            "Bonjour, j'ai terminé la première phase du projet. Pourriez-vous me donner votre feedback?",
          date: '2024-01-20T10:30:00'
        },
        {
          id: 2,
          expediteur: 'entreprise',
          contenu:
            "Excellent travail! Quelques ajustements à faire sur la partie analyse. Je vous envoie mes commentaires détaillés par email.",
          date: '2024-01-20T14:15:00'
        },
        {
          id: 3,
          expediteur: 'etudiant',
          contenu: "Merci pour vos retours. J'ai effectué les modifications demandées.",
          date: '2024-01-21T09:00:00'
        }
      ]
      setMessages(mockMessages)
    } catch (error) {
      console.error('Error fetching messages:', error)
    }
  }

  const handleSelectInternship = (internship) => {
    setSelectedInternship(internship)
    fetchMessages(internship.id)
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    try {
      // Plus tard : POST vers le backend
      // await axios.post(`/api/internships/${selectedInternship.id}/messages`, { contenu: newMessage })

      const newMsg = {
        id: messages.length + 1,
        expediteur: 'entreprise',
        contenu: newMessage,
        date: new Date().toISOString()
      }
      setMessages([...messages, newMsg])
      setNewMessage('')
    } catch (error) {
      console.error('Error sending message:', error)
      alert("Erreur lors de l'envoi du message")
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Stages en cours</h1>
        <p className="text-gray-500 mt-1">Suivez et communiquez avec vos stagiaires</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Internships list */}
        <div className="lg:col-span-1 space-y-4">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Stagiaires ({internships.length})</h3>
            <div className="space-y-3">
              {internships.map((internship) => (
                <div
                  key={internship.id}
                  onClick={() => handleSelectInternship(internship)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedInternship?.id === internship.id
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {internship.etudiant.prenom} {internship.etudiant.nom}
                      </p>
                      <p className="text-xs text-gray-600 truncate">{internship.offre.titre}</p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Progression</span>
                      <span>{internship.progression}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary-600 h-2 rounded-full transition-all"
                        style={{ width: `${internship.progression}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat interface */}
        <div className="lg:col-span-2">
          {selectedInternship ? (
            <div className="card h-[600px] flex flex-col">
              {/* Header */}
              <div className="pb-4 border-b">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {selectedInternship.etudiant.prenom} {selectedInternship.etudiant.nom}
                    </h3>
                    <p className="text-sm text-gray-600">{selectedInternship.offre.titre}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>
                      {new Date(selectedInternship.dateDebut).toLocaleDateString('fr-FR')} -{' '}
                      {new Date(selectedInternship.dateFin).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                      {selectedInternship.statut}
                    </span>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.expediteur === 'entreprise' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.expediteur === 'entreprise'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{message.contenu}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.expediteur === 'entreprise'
                            ? 'text-primary-100'
                            : 'text-gray-500'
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

              {/* Message input */}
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
          ) : (
            <div className="card h-[600px] flex items-center justify-center">
              <div className="text-center text-gray-500">
                <MessageSquare className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                <p>Sélectionnez un stagiaire pour commencer la conversation</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default InternshipsManagement