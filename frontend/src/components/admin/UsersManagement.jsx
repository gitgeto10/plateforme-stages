import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Search, Filter, Plus, Edit, Trash2, X, AlertCircle, CheckCircle, User, Mail, Phone } from 'lucide-react'

const UsersManagement = () => {
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [modalMode, setModalMode] = useState('create') // 'create' or 'edit'
  const [selectedUser, setSelectedUser] = useState(null)
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    password: '',
    role: 'ETUDIANT',
    filiere: '',
    niveau: '',
    nomEntreprise: '',
    secteurActivite: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers()
  }, [])

  useEffect(() => {
    filterUsers()
  }, [searchTerm, filterRole, users])

  const fetchUsers = async () => {
    try {
      const response = await axios.get('/api/admin/utilisateurs')

      const mappedUsers = response.data.map((account) => {
        const role = account.role?.name || 'USER'
        const fullName = account.user?.name || account.login || ''
        const nameParts = fullName.split(' ')
        const prenom = nameParts[0] || ''
        const nom = nameParts.slice(1).join(' ') || ''

        const diplomat = account.user?.diplomat || ''
        let filiere = ''
        let niveau = ''
        let nomEntreprise = ''

        if (role === 'ETUDIANT' && diplomat) {
          const parts = diplomat.split('-').map(p => p.trim())
          filiere = parts[0] || ''
          niveau = parts[1] || ''
        } else if (role === 'ENTREPRISE') {
          nomEntreprise = diplomat
        }

        return {
          id: account.id_acc,
          nom,
          prenom,
          email: account.user?.emailAddress || account.login,
          telephone: account.user?.phoneNumber || '',
          role,
          filiere,
          niveau,
          nomEntreprise,
          secteurActivite: '',
          dateInscription: new Date().toISOString()
        }
      })

      setUsers(mappedUsers)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching users:', error)
      setLoading(false)
    }
  }

  const filterUsers = () => {
    let filtered = users

    if (filterRole !== 'all') {
      filtered = filtered.filter(user => user.role === filterRole)
    }

    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setFilteredUsers(filtered)
  }

  const handleOpenModal = (mode, user = null) => {
    setModalMode(mode)
    setSelectedUser(user)
    setError('')
    setSuccess('')
    
    if (mode === 'edit' && user) {
      setFormData({
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        telephone: user.telephone,
        password: '',
        role: user.role,
        filiere: user.filiere || '',
        niveau: user.niveau || '',
        nomEntreprise: user.nomEntreprise || '',
        secteurActivite: user.secteurActivite || ''
      })
    } else {
      setFormData({
        nom: '',
        prenom: '',
        email: '',
        telephone: '',
        password: '',
        role: 'ETUDIANT',
        filiere: '',
        niveau: '',
        nomEntreprise: '',
        secteurActivite: ''
      })
    }
    
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!formData.nom || !formData.prenom || !formData.email) {
      setError('Veuillez remplir tous les champs obligatoires')
      return
    }

    if (modalMode === 'create' && !formData.password) {
      setError('Le mot de passe est obligatoire')
      return
    }

    try {
      if (modalMode === 'create') {
        const diplomat = formData.role === 'ETUDIANT'
          ? `${formData.filiere} - ${formData.niveau}`
          : formData.role === 'ENTREPRISE'
            ? formData.nomEntreprise
            : 'ADMIN'

        const payload = {
          name: `${formData.prenom} ${formData.nom}`.trim(),
          phone: formData.telephone,
          email: formData.email,
          city: '',
          diplomat,
          login: formData.email,
          password: formData.password,
          role: formData.role
        }

        await axios.post('/api/admin/utilisateurs', payload)
        setSuccess('Utilisateur créé avec succès')
      } else {
        const diplomat = formData.role === 'ETUDIANT'
          ? `${formData.filiere} - ${formData.niveau}`
          : formData.role === 'ENTREPRISE'
            ? formData.nomEntreprise
            : 'ADMIN'

        const payload = {
          name: `${formData.prenom} ${formData.nom}`.trim(),
          phone: formData.telephone,
          email: formData.email,
          city: '',
          diplomat
        }

        await axios.put(`/api/admin/utilisateurs/${selectedUser.id}`, payload)
        setSuccess('Utilisateur modifié avec succès')
      }
      
      setTimeout(() => {
        setShowModal(false)
        fetchUsers()
      }, 1500)
    } catch (error) {
      console.error('Error saving user:', error)
      setError(error.response?.data?.message || 'Erreur lors de l\'enregistrement')
    }
  }

  const handleDelete = async (userId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur?')) {
      return
    }

    try {
      await axios.delete(`/api/admin/utilisateurs/${userId}`)
      setUsers(users.filter(user => user.id !== userId))
    } catch (error) {
      console.error('Error deleting user:', error)
      alert('Erreur lors de la suppression')
    }
  }

  const getRoleBadgeColor = (role) => {
    switch (role) {
      case 'ETUDIANT':
        return 'bg-blue-100 text-blue-700'
      case 'ENTREPRISE':
        return 'bg-purple-100 text-purple-700'
      case 'ADMIN':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Gestion des utilisateurs</h1>
          <p className="text-gray-500 mt-1">Gérez tous les utilisateurs de la plateforme</p>
        </div>
        <button
          onClick={() => handleOpenModal('create')}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="h-5 w-5" />
          Nouvel utilisateur
        </button>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom ou email..."
              className="input-field pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              className="input-field pl-10"
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
            >
              <option value="all">Tous les rôles</option>
              <option value="ETUDIANT">Étudiants</option>
              <option value="ENTREPRISE">Entreprises</option>
              <option value="ADMIN">Administrateurs</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Total</p>
          <p className="text-3xl font-bold text-gray-900">{users.length}</p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Étudiants</p>
          <p className="text-3xl font-bold text-blue-600">
            {users.filter(u => u.role === 'ETUDIANT').length}
          </p>
        </div>
        <div className="card">
          <p className="text-sm text-gray-600 mb-1">Entreprises</p>
          <p className="text-3xl font-bold text-purple-600">
            {users.filter(u => u.role === 'ENTREPRISE').length}
          </p>
        </div>
      </div>

      {/* Users table */}
      {filteredUsers.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">Aucun utilisateur trouvé</p>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Utilisateur
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Rôle
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Détails
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date d'inscription
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <User className="h-5 w-5 text-primary-600" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">
                            {user.prenom} {user.nom}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900 flex items-center gap-1">
                        <Mail className="h-4 w-4 text-gray-400" />
                        {user.email}
                      </div>
                      {user.telephone && (
                        <div className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                          <Phone className="h-4 w-4 text-gray-400" />
                          {user.telephone}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getRoleBadgeColor(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">
                        {user.role === 'ETUDIANT' && (
                          <>
                            <div>{user.filiere}</div>
                            <div className="text-xs text-gray-500">{user.niveau}</div>
                          </>
                        )}
                        {user.role === 'ENTREPRISE' && (
                          <>
                            <div>{user.nomEntreprise}</div>
                            <div className="text-xs text-gray-500">{user.secteurActivite}</div>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(user.dateInscription).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleOpenModal('edit', user)}
                        className="text-blue-600 hover:text-blue-900 mr-3"
                      >
                        <Edit className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold text-gray-900">
                  {modalMode === 'create' ? 'Créer un utilisateur' : 'Modifier l\'utilisateur'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {error && (
                <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5" />
                  <span className="text-sm">{error}</span>
                </div>
              )}

              {success && (
                <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  <span className="text-sm">{success}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rôle *
                  </label>
                  <select
                    className="input-field"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    disabled={modalMode === 'edit'}
                  >
                    <option value="ETUDIANT">Étudiant</option>
                    <option value="ENTREPRISE">Entreprise</option>
                    <option value="ADMIN">Administrateur</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      required
                      className="input-field"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      className="input-field"
                      value={formData.prenom}
                      onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      className="input-field"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      className="input-field"
                      value={formData.telephone}
                      onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                    />
                  </div>
                </div>

                {modalMode === 'create' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mot de passe *
                    </label>
                    <input
                      type="password"
                      required
                      className="input-field"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    />
                  </div>
                )}

                {formData.role === 'ETUDIANT' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Filière
                      </label>
                      <select
                        className="input-field"
                        value={formData.filiere}
                        onChange={(e) => setFormData({ ...formData, filiere: e.target.value })}
                      >
                        <option value="">Sélectionner</option>
                        <option value="Informatique">Informatique</option>
                        <option value="Genie Civil">Génie Civil</option>
                        <option value="Design">Design</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Niveau
                      </label>
                      <select
                        className="input-field"
                        value={formData.niveau}
                        onChange={(e) => setFormData({ ...formData, niveau: e.target.value })}
                      >
                        <option value="">Sélectionner</option>
                        <option value="Licence 3">Licence 3</option>
                        <option value="Master 1">Master 1</option>
                        <option value="Master 2">Master 2</option>
                      </select>
                    </div>
                  </div>
                )}

                {formData.role === 'ENTREPRISE' && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nom de l'entreprise
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        value={formData.nomEntreprise}
                        onChange={(e) => setFormData({ ...formData, nomEntreprise: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Secteur d'activité
                      </label>
                      <input
                        type="text"
                        className="input-field"
                        value={formData.secteurActivite}
                        onChange={(e) => setFormData({ ...formData, secteurActivite: e.target.value })}
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-4 pt-6 border-t">
                  <button type="submit" className="flex-1 btn-primary">
                    {modalMode === 'create' ? 'Créer' : 'Modifier'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 btn-secondary"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default UsersManagement
