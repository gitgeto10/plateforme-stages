import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, Filter, CheckCircle, XCircle, Eye, Download, Mail, User, Calendar } from 'lucide-react'

const ApplicationsManagement = () => {
  const [applications, setApplications] = useState([])
  const [filteredApplications, setFilteredApplications] = useState([])
  const [filterStatus, setFilterStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedApplication, setSelectedApplication] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchApplications()
  }, [])

  useEffect(() => {
    filterApplications()
  }, [filterStatus, searchTerm, applications])

  const fetchApplications = async () => {
    try {
      // Adapter l'URL à ton backend si besoin
      // Par exemple : /api/entreprise/candidatures ou /api/applications?entrepriseId=...
      const response = await axios.get('/api/entreprise/candidatures')
      const apiApplications = response.data || []

      // Si ta réponse a un format différent, adapte ce mapping
      // Ici on suppose une structure proche du mock initial
      const mapped = apiApplications.map(a => ({
        id: a.id,
        etudiant: {
          nom: a.student?.lastName || a.etudiant?.nom || '',
          prenom: a.student?.firstName || a.etudiant?.prenom || '',
          email: a.student?.email || a.etudiant?.email || '',
          filiere: a.student?.filiere || a.etudiant?.filiere || '',
          niveau: a.student?.niveau || a.etudiant?.niveau || '',
        },
        offre: {
          titre: a.offer?.description || a.offre?.titre || 'Offre',
          id: a.offer?.id_off || a.offre?.id || null,
        },
        datePostulation: a.datePostulation || a.createdAt || a.date || null,
        statut: mapBackendStatusToLabel(a.status || a.statut),
        message: a.message || '',
        cv: a.cvFileName || a.cv || null,
      }))

      setApplications(mapped)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching applications:', error)
      setLoading(false)
    }
  }

  const mapBackendStatusToLabel = (status) => {
    if (!status) return 'En attente'
    const s = status.toString().toLowerCase()
    if (s === 'pending' || s === 'en_attente') return 'En attente'
    if (s === 'accepted' || s === 'accepte' || s === 'accepté' || s === 'acceptée') return 'Accepté'
    if (s === 'rejected' || s === 'refuse' || s === 'refusé') return 'Refusé'
    return 'En attente'
  }

  const mapLabelToBackendStatus = (label) => {
    switch (label) {
      case 'Accepté':
        return 'ACCEPTED'
      case 'Refusé':
        return 'REJECTED'
      case 'En attente':
      default:
        return 'PENDING'
    }
  }

  const filterApplications = () => {
    let filtered = applications

    if (filterStatus !== 'all') {
      filtered = filtered.filter(app => app.statut === filterStatus)
    }

    if (searchTerm) {
      const lower = searchTerm.toLowerCase()
      filtered = filtered.filter(app =>
        (app.etudiant.nom || '').toLowerCase().includes(lower) ||
        (app.etudiant.prenom || '').toLowerCase().includes(lower) ||
        (app.offre.titre || '').toLowerCase().includes(lower)
      )
    }

    setFilteredApplications(filtered)
  }

  const handleStatusUpdate = async (applicationId, newLabelStatus) => {
    try {
      const backendStatus = mapLabelToBackendStatus(newLabelStatus)

      // Adapter l'URL et le payload à ton backend
      await axios.put(`/api/entreprise/candidatures/${applicationId}`, { status: backendStatus })

      setApplications(applications.map(app =>
        app.id === applicationId ? { ...app, statut: newLabelStatus } : app
      ))
      setSelectedApplication(null)
    } catch (error) {
      console.error('Error updating application status:', error)
      alert('Erreur lors de la mise à jour du statut')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'En attente':
        return 'bg-yellow-100 text-yellow-700'
      case 'Accepté':
        return 'bg-green-100 text-green-700'
      case 'Refusé':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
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
        <h1 className="text-3xl font-bold text-gray-900">Gestion des candidatures</h1>
        <p className="text-gray-500 mt-1">Consultez et gérez les candidatures reçues</p>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom ou offre..."
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              className="input-field pl-10"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">Tous les statuts</option>
              <option value="En attente">En attente</option>
              <option value="Accepté">Accepté</option>
              <option value="Refusé">Refusé</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Total</p>
          <p className="text-3xl font-bold text-gray-900">{applications.length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">En attente</p>
          <p className="text-3xl font-bold text-yellow-600">
            {applications.filter(app => app.statut === 'En attente').length}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Acceptées</p>
          <p className="text-3xl font-bold text-green-600">
            {applications.filter(app => app.statut === 'Accepté').length}
          </p>
        </div>
      </div>

      {/* Applications list */}
      {filteredApplications.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">Aucune candidature trouvée</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredApplications.map((application) => (
            <div key={application.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <User className="h-5 w-5 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {application.etudiant.prenom} {application.etudiant.nom}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {application.etudiant.filiere} - {application.etudiant.niveau}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="h-4 w-4" />
                      <span>{application.etudiant.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4" />
                      <span>
                        Postulé le{' '}
                        {application.datePostulation &&
                          new Date(application.datePostulation).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                    <div className="text-sm">
                      <span className="font-medium">Offre: </span>
                      <span className="text-gray-600">{application.offre.titre}</span>
                    </div>
                  </div>

                  {application.message && (
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">{application.message}</p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col items-end gap-3 ml-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.statut)}`}>
                    {application.statut}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedApplication(application)}
                      className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                      title="Voir les détails"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                    <button
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Télécharger le CV"
                      // À implémenter : téléchargement réel du CV via une URL backend
                    >
                      <Download className="h-5 w-5" />
                    </button>
                  </div>

                  {application.statut === 'En attente' && (
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => handleStatusUpdate(application.id, 'Accepté')}
                        className="flex items-center gap-1 px-3 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <CheckCircle className="h-4 w-4" />
                        Accepter
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(application.id, 'Refusé')}
                        className="flex items-center gap-1 px-3 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition-colors"
                      >
                        <XCircle className="h-4 w-4" />
                        Refuser
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Application details modal */}
      {selectedApplication && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Détails de la candidature</h2>
                <button
                  onClick={() => setSelectedApplication(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Étudiant</h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="font-medium">Nom:</span>{' '}
                      {selectedApplication.etudiant.prenom} {selectedApplication.etudiant.nom}
                    </p>
                    <p>
                      <span className="font-medium">Email:</span> {selectedApplication.etudiant.email}
                    </p>
                    <p>
                      <span className="font-medium">Filière:</span> {selectedApplication.etudiant.filiere}
                    </p>
                    <p>
                      <span className="font-medium">Niveau:</span> {selectedApplication.etudiant.niveau}
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Offre</h3>
                  <p className="text-sm">{selectedApplication.offre.titre}</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">Message de motivation</h3>
                  <p className="text-sm text-gray-700">{selectedApplication.message}</p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-2">CV</h3>
                  <button className="btn-primary flex items-center gap-2">
                    <Download className="h-5 w-5" />
                    Télécharger le CV
                  </button>
                </div>

                {selectedApplication.statut === 'En attente' && (
                  <div className="flex items-center gap-3 pt-6 border-t">
                    <button
                      onClick={() => handleStatusUpdate(selectedApplication.id, 'Accepté')}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <CheckCircle className="h-5 w-5" />
                      Accepter la candidature
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(selectedApplication.id, 'Refusé')}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                    >
                      <XCircle className="h-5 w-5" />
                      Refuser la candidature
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ApplicationsManagement