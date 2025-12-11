import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogIn, User as UserIcon, Lock, AlertCircle, Briefcase, ArrowRight, Shield, Users, TrendingUp } from 'lucide-react'

const Login = () => {
  const navigate = useNavigate()
  const { login, user } = useAuth()
  const [formData, setFormData] = useState({
    login: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  React.useEffect(() => {
    if (user) {
      switch (user.role) {
        case 'ENTREPRISE':
          navigate('/entreprise')
          break
        case 'ETUDIANT':
          navigate('/etudiant/offres')
          break
        case 'ADMIN':
          navigate('/admin')
          break
        default:
          break
      }
    }
  }, [user, navigate])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!formData.login || !formData.password) {
      setError('Veuillez remplir tous les champs')
      return
    }

    setLoading(true)
    const result = await login(formData.login, formData.password)
    setLoading(false)

    if (!result.success) {
      setError(result.message)
    }
  }

  const features = [
    {
      icon: Briefcase,
      title: 'Gestion simplifiée',
      description: 'Gérez vos offres et candidatures en quelques clics'
    },
    {
      icon: Users,
      title: 'Mise en relation',
      description: 'Connectez entreprises et étudiants efficacement'
    },
    {
      icon: TrendingUp,
      title: 'Suivi en temps réel',
      description: 'Suivez l\'évolution de vos candidatures instantanément'
    }
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4">
      <div className="w-full max-w-6xl flex bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ minHeight: '600px', maxHeight: '90vh' }}>
        {/* Section gauche - Image et features */}
        <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-8 xl:p-12 relative overflow-hidden">
          {/* Motifs de fond */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
          </div>

          <div className="relative z-10 flex flex-col justify-between w-full">
            {/* Logo et titre */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center border border-white/30">
                  <Briefcase className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white">StageConnect</h1>
                  <p className="text-blue-100 text-sm">Plateforme de gestion de stages</p>
                </div>
              </div>

              {/* Image d'illustration */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 mb-6">
                <div className="aspect-square bg-gradient-to-br from-white/20 to-white/5 rounded-xl flex items-center justify-center max-w-sm mx-auto">
                  <div className="text-center">
                    <Shield className="h-24 w-24 text-white/80 mx-auto mb-4" />
                    <p className="text-white text-lg font-semibold">Connexion sécurisée</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-3">
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <div key={index} className="flex items-start gap-3 bg-white/10 backdrop-blur-lg rounded-xl p-3 border border-white/20">
                    <div className="flex-shrink-0 h-10 w-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold text-sm mb-1">{feature.title}</h3>
                      <p className="text-blue-100 text-xs">{feature.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Section droite - Formulaire */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-8 xl:p-12">
          <div className="w-full max-w-md space-y-6">
            {/* En-tête mobile */}
            <div className="lg:hidden text-center mb-6">
              <div className="mx-auto h-14 w-14 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg mb-3">
                <Briefcase className="h-7 w-7 text-white" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">StageConnect</h2>
            </div>

            {/* Titre */}
            <div className="text-center lg:text-left">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
                Bienvenue ! 👋
              </h2>
              <p className="text-gray-600 text-sm lg:text-base">
                Connectez-vous pour accéder à votre espace
              </p>
            </div>

            {/* Formulaire */}
            <div className="space-y-5">
              {error && (
                <div className="bg-red-50 border-2 border-red-100 text-red-700 px-4 py-3 rounded-2xl flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-medium">{error}</span>
                </div>
              )}

              <form className="space-y-5" onSubmit={handleSubmit}>
                {/* Login */}
                <div>
                  <label htmlFor="login" className="block text-sm font-semibold text-gray-700 mb-2">
                    Identifiant
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <UserIcon className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    <input
                      id="login"
                      name="login"
                      type="text"
                      required
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 hover:border-gray-300"
                      placeholder="Votre identifiant"
                      value={formData.login}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                    Mot de passe
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400 hover:border-gray-300"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Options */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <input
                      id="remember-me"
                      name="remember-me"
                      type="checkbox"
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                    />
                    <label htmlFor="remember-me" className="ml-2 block text-gray-700 cursor-pointer">
                      Se souvenir
                    </label>
                  </div>

                  <a href="#" className="font-semibold text-blue-600 hover:text-blue-700 transition-colors">
                    Mot de passe oublié?
                  </a>
                </div>

                {/* Bouton de connexion */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3.5 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      <span>Connexion...</span>
                    </>
                  ) : (
                    <>
                      <span>Se connecter</span>
                      <ArrowRight className="h-5 w-5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Lien d'inscription */}
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-gray-600 text-sm mb-3">
                Pas encore de compte?
              </p>
              <Link
                to="/register"
                className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold transition-colors group text-sm"
              >
                <span>Créer un compte gratuitement</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login