import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { UserPlus, Mail, Lock, User, Phone, AlertCircle, CheckCircle, MapPin } from 'lucide-react'

const Register = () => {
  const navigate = useNavigate()
  const { register } = useAuth()

  const roleOptions = [
    { id: 1, label: 'Étudiant' },
    { id: 3, label: 'Entreprise' }
  ]

  const domainOptions = [
    { id: 2, label: 'Informatique' },
    { id: 3, label: 'Finance' },
    { id: 4, label: 'Marketing' },
    { id: 5, label: 'Ressources Humaines' }
  ]

  const diplomaOptionsStudent = [
    { value: 'Licence', label: 'Licence' },
    { value: 'Master', label: 'Master' },
    { value: 'Doctorat', label: 'Doctorat' }
  ]

  const diplomaOptionsEntreprise = [
    { value: 'Responsable RH', label: 'Responsable RH' },
    { value: 'Responsable stages', label: 'Responsable stages' },
    { value: 'Manager', label: 'Manager' }
  ]

  const [formData, setFormData] = useState({
    name: '',
    city: '',
    diplomat: '',
    emailAddress: '',
    phoneNumber: '',
    login: '',
    password: '',
    confirmPassword: '',
    roleId: '',
    domainId: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const validateForm = () => {
    if (!formData.name || !formData.emailAddress || !formData.login || !formData.password || !formData.roleId || !formData.domainId) {
      setError('Veuillez remplir tous les champs obligatoires (*)')
      return false
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.emailAddress)) {
      setError('Adresse email invalide')
      return false
    }

    if (formData.password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères')
      return false
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Les mots de passe ne correspondent pas')
      return false
    }

    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!validateForm()) {
      return
    }

    setLoading(true)
    const payload = {
      name: formData.name,
      city: formData.city || '',
      diplomat: formData.diplomat || '',
      emailAddress: formData.emailAddress,
      phoneNumber: formData.phoneNumber || '',
      login: formData.login,
      password: formData.password,
      roleId: Number(formData.roleId),
      domainId: Number(formData.domainId)
    }
    const result = await register(payload)
    setLoading(false)

    if (result.success) {
      setSuccess(true)
      setTimeout(() => {
        navigate('/login')
      }, 2000)
    } else {
      setError(result.message)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-accent-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-primary-600 rounded-full flex items-center justify-center">
            <UserPlus className="h-8 w-8 text-white" />
          </div>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Créer un compte
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Rejoignez la plateforme de gestion de stages
          </p>
        </div>

        <div className="card">
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {success && (
            <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              <span className="text-sm">Inscription réussie! Redirection...</span>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>

            {/* Informations utilisateur */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="input-field"
                  placeholder="Nom complet"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                  Ville
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    className="input-field pl-10"
                    placeholder="ex: Casablanca"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="emailAddress" className="block text-sm font-medium text-gray-700 mb-2">
                Adresse email *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="emailAddress"
                  name="emailAddress"
                  type="email"
                  required
                  className="input-field pl-10"
                  placeholder="exemple@email.com"
                  value={formData.emailAddress}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700 mb-2">
                Téléphone
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  className="input-field pl-10"
                  placeholder="+212 6XX XXX XXX"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Diplôme (diplomat) et Login */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="diplomat" className="block text-sm font-medium text-gray-700 mb-2">
                  Diplôme / Profil
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <select
                    id="diplomat"
                    name="diplomat"
                    className="input-field pl-10"
                    value={formData.diplomat}
                    onChange={handleChange}
                  >
                    <option value="">Choisissez une option</option>
                    {(formData.roleId === '3' ? diplomaOptionsEntreprise : diplomaOptionsStudent).map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="login" className="block text-sm font-medium text-gray-700 mb-2">
                  Identifiant (login) *
                </label>
                <input
                  id="login"
                  name="login"
                  type="text"
                  required
                  className="input-field"
                  placeholder="ex: jdoe"
                  value={formData.login}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Mot de passe *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    className="input-field pl-10"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmer le mot de passe *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    className="input-field pl-10"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Role et Domaine */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="roleId" className="block text-sm font-medium text-gray-700 mb-2">
                  Rôle *
                </label>
                <select
                  id="roleId"
                  name="roleId"
                  required
                  className="input-field"
                  value={formData.roleId}
                  onChange={handleChange}
                >
                  <option value="">Choisissez un rôle</option>
                  {roleOptions.map(role => (
                    <option key={role.id} value={role.id}>{role.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="domainId" className="block text-sm font-medium text-gray-700 mb-2">
                  Domaine *
                </label>
                <select
                  id="domainId"
                  name="domainId"
                  required
                  className="input-field"
                  value={formData.domainId}
                  onChange={handleChange}
                >
                  <option value="">Choisissez un domaine</option>
                  {domainOptions.map(domain => (
                    <option key={domain.id} value={domain.id}>{domain.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Inscription...
                </>
              ) : (
                <>
                  <UserPlus className="h-5 w-5" />
                  S'inscrire
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Vous avez déjà un compte?{' '}
              <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500">
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
