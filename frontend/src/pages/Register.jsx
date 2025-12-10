import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { UserPlus, Mail, Lock, User, Phone, AlertCircle, CheckCircle, MapPin, Briefcase, ArrowRight, Building2, GraduationCap, Rocket } from 'lucide-react'
import axios from 'axios'

const Register = () => {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [roles, setRoles] = useState([])
  const [domains, setDomains] = useState([])
  const [allDiplomas, setAllDiplomas] = useState([])
  const [filteredDiplomas, setFilteredDiplomas] = useState([])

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
  const [currentStep, setCurrentStep] = useState(1)

  useEffect(() => {
    fetchRoles()
    fetchDomains()
    fetchDiplomas()
  }, [])

  useEffect(() => {
    if (formData.roleId) {
      const selectedRole = roles.find(r => r.id === Number(formData.roleId))
      if (selectedRole) {
        const roleType = selectedRole.name.toLowerCase() === 'entreprise' ? 'entreprise' : 'student'
        const filtered = allDiplomas.filter(d => d.roleType === roleType)
        setFilteredDiplomas(filtered)
      }
    } else {
      setFilteredDiplomas([])
    }
    setFormData(prev => ({ ...prev, diplomat: '' }))
  }, [formData.roleId, roles, allDiplomas])

  const fetchRoles = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/auth/roles')
      setRoles(response.data)
    } catch (error) {
      setRoles([
        { id: 1, name: 'Étudiant' },
        { id: 3, name: 'Entreprise' }
      ])
    }
  }

  const fetchDomains = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/auth/domains')
      setDomains(response.data)
    } catch (error) {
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
      const response = await axios.get('http://localhost:8080/api/auth/diplomas')
      setAllDiplomas(response.data)
    } catch (error) {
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

  const benefits = [
    {
      icon: Rocket,
      title: 'Démarrage rapide',
      description: 'Inscription en 2 minutes'
    },
    {
      icon: Building2,
      title: 'Pour les entreprises',
      description: 'Trouvez les meilleurs talents'
    },
    {
      icon: GraduationCap,
      title: 'Pour les étudiants',
      description: 'Découvrez des opportunités'
    }
  ]

  const steps = [
    { number: 1, title: 'Infos', description: 'Coordonnées' },
    { number: 2, title: 'Profil', description: 'Rôle' },
    { number: 3, title: 'Sécurité', description: 'Accès' }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4">
      <div className="w-full max-w-7xl flex bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ minHeight: '700px', maxHeight: '95vh' }}>
        {/* Section gauche - Image et benefits */}
        <div className="hidden lg:flex lg:w-2/5 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6 xl:p-10 relative overflow-hidden">
          {/* Motifs de fond */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 flex flex-col justify-between w-full">
            {/* Logo */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="h-12 w-12 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30">
                  <Briefcase className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">StageConnect</h1>
                  <p className="text-purple-100 text-sm">Rejoignez-nous</p>
                </div>
              </div>

              {/* Illustration */}
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 mb-6">
                <div className="aspect-square bg-gradient-to-br from-white/20 to-white/5 rounded-2xl flex items-center justify-center max-w-sm mx-auto">
                  <div className="text-center">
                    <UserPlus className="h-20 w-20 text-white/80 mx-auto mb-4" />
                    <p className="text-white text-lg font-bold mb-1">Créez votre compte</p>
                    <p className="text-purple-100 text-sm">Opportunités uniques</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="space-y-3">
              <h3 className="text-white font-bold text-base mb-4">Pourquoi nous rejoindre?</h3>
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon
                return (
                  <div key={index} className="flex items-start gap-3 bg-white/10 backdrop-blur-lg rounded-2xl p-3 border border-white/20">
                    <div className="flex-shrink-0 h-10 w-10 bg-white/20 rounded-xl flex items-center justify-center">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1">{benefit.title}</h4>
                      <p className="text-purple-100 text-xs">{benefit.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Section droite - Formulaire avec scroll */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 lg:p-8 xl:p-10">
            <div className="max-w-2xl mx-auto space-y-6">
              {/* En-tête mobile */}
              <div className="lg:hidden text-center mb-6">
                <div className="mx-auto h-14 w-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg mb-3">
                  <UserPlus className="h-7 w-7 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-800">StageConnect</h2>
              </div>

              {/* Titre */}
              <div className="text-center lg:text-left">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                  Créer un compte 🚀
                </h2>
                <p className="text-gray-600 text-sm lg:text-base">
                  Rejoignez des milliers d'utilisateurs satisfaits
                </p>
              </div>

              {/* Progress Steps - Version compacte */}
              <div className="flex items-center justify-between px-4">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex items-center flex-1">
                    <div className="flex flex-col items-center">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold border-2 transition-all text-sm ${
                        currentStep >= step.number
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-transparent'
                          : 'bg-white text-gray-400 border-gray-300'
                      }`}>
                        {step.number}
                      </div>
                      <div className="mt-2 text-center">
                        <p className={`text-xs font-semibold ${currentStep >= step.number ? 'text-indigo-600' : 'text-gray-400'}`}>
                          {step.title}
                        </p>
                        <p className="text-xs text-gray-400 hidden sm:block">{step.description}</p>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div className={`flex-1 h-1 mx-2 rounded transition-all ${
                        currentStep > step.number ? 'bg-gradient-to-r from-indigo-500 to-purple-600' : 'bg-gray-200'
                      }`}></div>
                    )}
                  </div>
                ))}
              </div>

              {/* Formulaire */}
              <div className="bg-gray-50 rounded-3xl shadow-xl border border-gray-200 p-6 lg:p-8">
                {error && (
                  <div className="mb-4 bg-red-50 border-2 border-red-100 text-red-700 px-4 py-3 rounded-2xl flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">{error}</span>
                  </div>
                )}

                {success && (
                  <div className="mb-4 bg-green-50 border-2 border-green-100 text-green-700 px-4 py-3 rounded-2xl flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-medium">
                      Inscription réussie! Redirection...
                    </span>
                  </div>
                )}

                <form className="space-y-5" onSubmit={handleSubmit}>
                  {/* Étape 1: Informations personnelles */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b-2 border-gray-200">
                      <div className="h-8 w-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <User className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">Informations personnelles</h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                          Nom complet <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 text-sm"
                          placeholder="Jean Dupont"
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() => setCurrentStep(1)}
                        />
                      </div>

                      <div>
                        <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">
                          Ville
                        </label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MapPin className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                          </div>
                          <input
                            id="city"
                            name="city"
                            type="text"
                            className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 text-sm"
                            placeholder="Casablanca"
                            value={formData.city}
                            onChange={handleChange}
                            onFocus={() => setCurrentStep(1)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="emailAddress" className="block text-sm font-semibold text-gray-700 mb-2">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                          </div>
                          <input
                            id="emailAddress"
                            name="emailAddress"
                            type="email"
                            required
                            className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 text-sm"
                            placeholder="exemple@email.com"
                            value={formData.emailAddress}
                            onChange={handleChange}
                            onFocus={() => setCurrentStep(1)}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="phoneNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                          Téléphone
                        </label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Phone className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                          </div>
                          <input
                            id="phoneNumber"
                            name="phoneNumber"
                            type="tel"
                            className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 text-sm"
                            placeholder="+212 6XX XXX XXX"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            onFocus={() => setCurrentStep(1)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Étape 2: Profil */}
                  <div className="space-y-4 pt-4">
                    <div className="flex items-center gap-2 pb-3 border-b-2 border-gray-200">
                      <div className="h-8 w-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Briefcase className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">Profil professionnel</h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="roleId" className="block text-sm font-semibold text-gray-700 mb-2">
                          Rôle <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="roleId"
                          name="roleId"
                          required
                          className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 text-sm"
                          value={formData.roleId}
                          onChange={handleChange}
                          onFocus={() => setCurrentStep(2)}
                        >
                          <option value="">Choisissez un rôle</option>
                          {roles.map(role => (
                            <option key={role.id} value={role.id}>{role.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="domainId" className="block text-sm font-semibold text-gray-700 mb-2">
                          Domaine <span className="text-red-500">*</span>
                        </label>
                        <select
                          id="domainId"
                          name="domainId"
                          required
                          className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 text-sm"
                          value={formData.domainId}
                          onChange={handleChange}
                          onFocus={() => setCurrentStep(2)}
                        >
                          <option value="">Choisissez un domaine</option>
                          {domains.map(domain => (
                            <option key={domain.id} value={domain.id}>
                              {domain.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="diplomat" className="block text-sm font-semibold text-gray-700 mb-2">
                        Diplôme / Profil
                      </label>
                      <select
                        id="diplomat"
                        name="diplomat"
                        className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                        value={formData.diplomat}
                        onChange={handleChange}
                        disabled={!formData.roleId}
                        onFocus={() => setCurrentStep(2)}
                      >
                        <option value="">
                          {formData.roleId ? 'Choisissez une option' : 'Sélectionnez d\'abord un rôle'}
                        </option>
                        {filteredDiplomas.map(opt => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Étape 3: Sécurité */}
                  <div className="space-y-4 pt-4">
                    <div className="flex items-center gap-2 pb-3 border-b-2 border-gray-200">
                      <div className="h-8 w-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                        <Lock className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">Sécurité du compte</h3>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="login" className="block text-sm font-semibold text-gray-700 mb-2">
                        Identifiant <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="login"
                        name="login"
                        type="text"
                        required
                        className="w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 text-sm"
                        placeholder="jdupont"
                        value={formData.login}
                        onChange={handleChange}
                        onFocus={() => setCurrentStep(3)}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                          Mot de passe <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                          </div>
                          <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 text-sm"
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={handleChange}
                            onFocus={() => setCurrentStep(3)}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-700 mb-2">
                          Confirmer <span className="text-red-500">*</span>
                        </label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                          </div>
                          <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            required
                            className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 text-sm"
                            placeholder="••••••••"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            onFocus={() => setCurrentStep(3)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bouton d'inscription */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-semibold py-3.5 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {loading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                        <span>Inscription...</span>
                      </>
                    ) : (
                      <>
                        <span>Créer mon compte</span>
                        <ArrowRight className="h-5 w-5" />
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Lien de connexion */}
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-3">
                  Vous avez déjà un compte?
                </p>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold transition-colors group text-sm"
                >
                  <span>Se connecter</span>
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register