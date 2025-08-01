import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { Lock, User, ArrowRight, Eye, EyeOff, Shield } from 'lucide-react'

const Login = ({ onLogin, onCancel }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('user', credentials.username)
        .eq('password', credentials.password)
        .single()

      if (error || !data) {
        setError('Credenciales incorrectas')
        return
      }

      onLogin(data)
    } catch (err) {
      setError('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center relative overflow-hidden">
      {/* Fondo con efectos */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-900/20 via-[#0D0D0D] to-cyan-900/20"></div>
      <div className="absolute inset-0" style={{
        backgroundImage: `radial-gradient(circle at 20% 80%, rgba(255, 46, 154, 0.1) 0%, transparent 50%),
                         radial-gradient(circle at 80% 20%, rgba(46, 254, 220, 0.1) 0%, transparent 50%)`
      }}></div>
      
      {/* Partículas flotantes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-pink-500 rounded-full opacity-20 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      {/* Contenedor principal */}
      <div className="relative w-full max-w-md mx-6">
        {/* Card de login */}
        <div className="glass-effect rounded-3xl p-8 shadow-2xl border border-gray-700/50">
          {/* Header */}
          <div className="text-center mb-8">
            {/* Icono de seguridad */}
            <div className="w-20 h-20 mx-auto mb-6 relative">
              <div className="w-full h-full bg-gradient-to-br from-pink-500 to-cyan-400 rounded-2xl flex items-center justify-center pulse-glow">
                <Shield size={36} className="text-white" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-pink-500 to-cyan-400 rounded-2xl blur-xl opacity-30 animate-pulse"></div>
            </div>
            
            <h1 className="text-3xl font-bold mb-2 gradient-text">
              ACCESO ADMIN
            </h1>
            <p className="text-[#B3B3B3] text-sm">
              Ingresa tus credenciales para continuar
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-6 p-4 bg-red-600/20 border border-red-500/50 rounded-xl text-red-400 text-sm text-center backdrop-blur-sm">
              {error}
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Campo de usuario */}
            <div>
              <label className="flex items-center gap-2 text-[#F5F5F5] text-sm font-medium mb-2">
                <User size={16} />
                Usuario
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="username"
                  value={credentials.username}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 bg-[#1F1F1F] border border-gray-600 rounded-xl text-[#F5F5F5] placeholder-[#B3B3B3] focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all duration-300"
                  placeholder="Ingresa tu usuario"
                />
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/10 to-cyan-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            {/* Campo de contraseña */}
            <div>
              <label className="flex items-center gap-2 text-[#F5F5F5] text-sm font-medium mb-2">
                <Lock size={16} />
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-4 pr-12 bg-[#1F1F1F] border border-gray-600 rounded-xl text-[#F5F5F5] placeholder-[#B3B3B3] focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all duration-300"
                  placeholder="Ingresa tu contraseña"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#B3B3B3] hover:text-pink-500 transition-colors duration-300"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500/10 to-cyan-500/10 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
              </div>
            </div>

            {/* Botones */}
            <div className="space-y-4 pt-4">
              {/* Botón de login */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-pink-600 to-cyan-500 hover:from-pink-500 hover:to-cyan-400 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 shadow-2xl hover:shadow-pink-500/25 neon-button group"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                    <span>Verificando...</span>
                  </>
                ) : (
                  <>
                    <span>Iniciar Sesión</span>
                    <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </button>

              {/* Botón de cancelar */}
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="w-full bg-[#1F1F1F] hover:bg-[#2A2A2A] text-[#B3B3B3] hover:text-[#F5F5F5] py-4 px-6 rounded-xl font-medium transition-all duration-300 border border-gray-600 hover:border-gray-500"
                >
                  Volver al Menú
                </button>
              )}
            </div>
          </form>

          {/* Footer */}
          <div className="text-center mt-8 pt-6 border-t border-gray-700">
            <p className="text-[#B3B3B3] text-xs">
              Acceso restringido • Solo personal autorizado
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
