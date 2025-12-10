import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { UserPlus, X, AlertCircle, CheckCircle, Loader } from 'lucide-react'

const UserForm = ({ user, onClose, onSuccess }) => {
  // ✅ States pour les données dynamiques
  const [roles, setRoles] = useState([])
  const [domains, setDomains] = useState([])
  const [allDiplomas, setAllDiplomas] = useState([])
  const [filteredDiplomas, setFilteredDiplomas] = useState([])
  const [loadingData, setLoadingData] = useState(true)

  const [formData, setFormData] = useState({
    name: '',
    city: '',
    diplomat: '',
    emailAddress: '',
    phoneNumber: '',
    login: '',
    password: '',
    roleId: '',
    domainId: '',
    active: true
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  // ✅ Charger les données initiales
  useEffect(() => {
    const loadData = async () => {
      setLoadingData(true)
      await Promise.all([
        fetchAllRoles(),
        fetchDomains(),
        fetchDiplomas()
      ])
      setLoadingData(false)
    }
    loadData()
  }, [])

  // ✅ Pré-remplir le formulaire en mode édition (APRÈS chargement des rôles)
  useEffect(() => {
    if (user && roles.length > 0) {
      console.log('🔵 Mode édition - Utilisateur reçu:', user)
      
      // ✅ Récupérer roleId
      let userRoleId = user.roleId
      
      // Si roleId n'est pas fourni, le déduire depuis roleName
      if (!userRoleId && user.roleName) {
        const matchedRole = roles.find(r => 
          r.name.toUpperCase() === user.roleName.replace('ROLE_', '').toUpperCase()
        )
        userRoleId = matchedRole?.id || ''
        console.log('🔍 RoleId déduit depuis roleName:', userRoleId)
      }

      // ✅ Récupérer domainId
      const userDomainId = user.domainId || ''

      console.log('📋 Données pré-remplies:', {
        name: user.userName || user.name,
        email: user.email || user.userEmail,
        roleId: userRoleId,
        domainId: userDomainId,
        diplomat: user.diplomat,
        phoneNumber: user.phoneNumber,
        city: user.city
      })

      setFormData({
        name: user.userName || user.name || '',
        city: user.city || '',
        diplomat: user.diplomat || '',
        emailAddress: user.email || user.userEmail || '',
        phoneNumber: user.phoneNumber || '',
        login: user.login || '',
        password: '', // Laisser vide en mode édition
        roleId: userRoleId,
        domainId: userDomainId,
        active: user.active !== undefined ? user.active : true
      })
    }
  }, [user, roles])

  // ✅ Filtrer les diplômes selon le rôle
  useEffect(() => {
    if (formData.roleId && roles.length > 0 && allDiplomas.length > 0) {
      const selectedRole = roles.find(r => r.id === Number(formData.roleId))
      if (selectedRole) {
        const roleType = selectedRole.name.toLowerCase() === 'entreprise' ? 'entreprise' : 'student'
        const filtered = allDiplomas.filter(d => d.roleType === roleType)
        setFilteredDiplomas(filtered)
      }
    } else {
      setFilteredDiplomas([])
    }
  }, [formData.roleId, roles, allDiplomas])

  const fetchAllRoles = async () => {
    try {
      console.log('📡 Chargement des rôles...')
      const token = localStorage.getItem('token')
      const response = await axios.get('http://localhost:8080/api/admin/roles', {
        headers: { 'Authorization': `Bearer ${token}` }
      })
      console.log('✅ Rôles reçus:', response.data)
      setRoles(response.data)
    } catch (error) {
      console.error('❌ Erreur chargement rôles:', error)
      setRoles([
        { id: 1, name: 'Étudiant' },
        { id: 2, name: 'Admin' },
        { id: 3, name: 'Entreprise' }
      ])
    }
  }

  const fetchDomains = async () => {
    try {
      console.log('📡 Chargement des domaines...')
      const response = await axios.get('http://localhost:8080/api/auth/domains')
      console.log('✅ Domaines reçus:', response.data)
      setDomains(response.data)
    } catch (error) {
      console.error('❌ Erreur chargement domaines:', error)
      setDomains([
        { id: 2, name: 'Informatique' },
        { id: 3, name: 'Finance' },
        { id: 4, name: 'Marketing' },
        { id: 5, name: 'Ressources Humaines' }
      ])
    }
  }

  const fetchDiplomas = async () => {
    try {
      console.log('📡 Chargement des diplômes...')
      const response = await axios.get('http://localhost:8080/api/auth/diplomas')
      console.log('✅ Diplômes reçus:', response.data)
      setAllDiplomas(response.data)
    } catch (error) {
      console.error('❌ Erreur chargement diplômes:', error)
      setAllDiplomas([
        { value: 'Licence', label: 'Licence', roleType: 'student' },
        { value: 'Master', label: 'Master', roleType: 'student' },
        { value: 'Doctorat', label: 'Doctorat', roleType: 'student' },
        { value: 'Responsable RH', label: 'Responsable RH', roleType: 'entreprise' },
        { value: 'Responsable stages', label: 'Responsable stages', roleType: 'entreprise' },
        { value: 'Manager', label: 'Manager', roleType: 'entreprise' }
      ])
    }
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const token = localStorage.getItem('token')
      
      // ✅ Construction du payload (TOUS les champs)
      const payload = {
        name: formData.name.trim(),
        email: formData.emailAddress.trim(),
        login: formData.login.trim(),
        roleId: Number(formData.roleId),
        domainId: Number(formData.domainId),
        city: formData.city?.trim() || '',
        diplomat: formData.diplomat?.trim() || '',
        phoneNumber: formData.phoneNumber?.trim() || ''
      }

      // Ajouter le mot de passe seulement s'il est renseigné
      if (formData.password && formData.password.trim()) {
        payload.password = formData.password
      }

      // En mode édition, ajouter le statut actif
      if (user) {
        payload.active = formData.active
      }

      console.log('📤 Payload complet envoyé:', payload)

      if (user) {
        // ✅ Mode édition
        await axios.put(
          `http://localhost:8080/api/admin/utilisateurs/${user.id}`, 
          payload, 
          {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        )
        console.log('✅ Utilisateur modifié avec succès')
      } else {
        // ✅ Mode création
        await axios.post(
          'http://localhost:8080/api/admin/utilisateurs', 
          payload, 
          {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        )
        console.log('✅ Utilisateur créé avec succès')
      }

      setSuccess(true)
      setTimeout(() => {
        onSuccess()
      }, 1500)
    } catch (error) {
      console.error('❌ Erreur complète:', error)
      console.error('❌ Réponse serveur:', error.response?.data)
      const errorMessage = error.response?.data?.message || 
                          error.response?.data || 
                          'Erreur lors de l\'enregistrement'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // ✅ Loader pendant le chargement des données
  if (loadingData) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <Loader className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" />
            <p className="text-gray-600">Chargement des données...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 my-8">
        {/* Header du modal */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center">
              <UserPlus className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {user ? 'Modifier l\'utilisateur' : 'Nouvel Utilisateur'}
              </h2>
              <p className="text-sm text-gray-600">
                {user ? 'Mettre à jour les informations' : 'Créer un nouveau compte'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Contenu du modal */}
        <div className="p-6 max-h-[calc(100vh-200px)] overflow-y-auto">
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
              <CheckCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm">
                {user ? 'Utilisateur modifié avec succès!' : 'Utilisateur créé avec succès!'}
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Ex: Jean Dupont"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ville
                </label>
                <input
                  type="text"
                  name="city"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Ex: Casablanca"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="emailAddress"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.emailAddress}
                  onChange={handleChange}
                  placeholder="exemple@email.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  name="phoneNumber"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="+212 6XX XXX XXX"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Login *
                </label>
                <input
                  type="text"
                  name="login"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.login}
                  onChange={handleChange}
                  placeholder="Ex: jdupont"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mot de passe {user ? '(laisser vide pour ne pas changer)' : '*'}
                </label>
                <input
                  type="password"
                  name="password"
                  required={!user}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rôle *
                </label>
                <select
                  name="roleId"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.roleId}
                  onChange={handleChange}
                >
                  <option value="">Choisir un rôle</option>
                  {roles.map(role => (
                    <option key={role.id} value={role.id}>
                      {role.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Domaine *
                </label>
                <select
                  name="domainId"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.domainId}
                  onChange={handleChange}
                >
                  <option value="">Choisir un domaine</option>
                  {domains.map(domain => (
                    <option key={domain.id} value={domain.id}>
                      {domain.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Diplôme / Profil
              </label>
              <select
                name="diplomat"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={formData.diplomat}
                onChange={handleChange}
                disabled={!formData.roleId}
              >
                <option value="">
                  {formData.roleId ? 'Choisissez une option' : 'Sélectionnez d\'abord un rôle'}
                </option>
                {filteredDiplomas.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Statut actif (uniquement en mode édition) */}
            {user && (
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="active"
                  id="active"
                  checked={formData.active}
                  onChange={handleChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="active" className="text-sm font-medium text-gray-700">
                  Compte actif
                </label>
              </div>
            )}

            {/* Footer du modal */}
            <div className="flex gap-4 pt-4 border-t border-gray-200">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
              >
                {loading ? (
                  <>
                    <Loader className="animate-spin h-5 w-5" />
                    Enregistrement...
                  </>
                ) : (
                  <>
                    <UserPlus className="h-5 w-5" />
                    {user ? 'Modifier' : 'Créer'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default UserForm