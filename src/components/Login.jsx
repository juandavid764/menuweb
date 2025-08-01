import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { Lock, User, ArrowRight, Eye, EyeOff, Crown } from 'lucide-react'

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
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center relative overflow-hidden px-3 sm:px-4 py-4 sm:py-6">
      {/* Fondo con efectos */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-950/20 to-zinc-950"></div>
      
      {/* Contenedor principal */}
      <div className="relative w-full max-w-sm sm:max-w-md">
        {/* Card de login */}
        <div className="bg-zinc-900 rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl border border-amber-500/20">
          {/* Header */}
          <div className="text-center mb-4 sm:mb-6 lg:mb-8">
            {/* Icono de seguridad */}
            <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 mx-auto mb-3 sm:mb-4 lg:mb-6 relative">
              <div className="w-full h-full bg-amber-500 rounded-2xl flex items-center justify-center">
                <Crown size={20} className="text-zinc-900 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
              </div>
            </div>
            
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-2 text-amber-400 leading-tight">
              ACCESO ADMIN
            </h1>
            <p className="text-sm sm:text-base text-amber-200">
              Ingresa tus credenciales para continuar
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="mb-3 sm:mb-4 lg:mb-6 p-3 sm:p-4 bg-red-600/20 border border-red-500/50 rounded-xl text-red-400 text-xs sm:text-sm text-center">
              {error}
            </div>
          )}

          {/* Formulario */}
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 lg:space-y-6">
            {/* Campo de usuario */}
            <div>
              <label className="flex items-center gap-1.5 sm:gap-2 text-amber-50 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                <User size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
                Usuario
              </label>
              <input
                type="text"
                name="username"
                value={credentials.username}
                onChange={handleChange}
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 bg-zinc-800 border border-amber-500/30 rounded-lg text-amber-50 placeholder-amber-300/50 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 transition-all duration-300 text-sm sm:text-base touch-manipulation"
                placeholder="Ingresa tu usuario"
              />
            </div>

            {/* Campo de contraseña */}
            <div>
              <label className="flex items-center gap-1.5 sm:gap-2 text-amber-50 text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">
                <Lock size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
                Contraseña
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 pr-10 sm:pr-12 bg-zinc-800 border border-amber-500/30 rounded-lg text-amber-50 placeholder-amber-300/50 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 transition-all duration-300 text-sm sm:text-base touch-manipulation"
                  placeholder="Ingresa tu contraseña"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 text-amber-300 hover:text-amber-400 transition-colors duration-300 touch-manipulation"
                >
                  {showPassword ? <EyeOff size={16} className="sm:w-[18px] sm:h-[18px]" /> : <Eye size={16} className="sm:w-[18px] sm:h-[18px]" />}
                </button>
              </div>
            </div>

            {/* Botones */}
            <div className="space-y-2 sm:space-y-3 lg:space-y-4 pt-2 sm:pt-4">
              {/* Botón de login */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-amber-500 hover:bg-amber-400 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-zinc-900 py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg text-sm sm:text-base touch-manipulation"
              >
                {loading ? (
                  <>
                    <div className="loading-spinner rounded-full h-4 w-4 sm:h-5 sm:w-5 border-2 border-zinc-900/30 border-t-zinc-900"></div>
                    <span>Verificando...</span>
                  </>
                ) : (
                  <>
                    <span>Iniciar Sesión</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300 sm:w-[18px] sm:h-[18px]" />
                  </>
                )}
              </button>

              {/* Botón de cancelar */}
              {onCancel && (
                <button
                  type="button"
                  onClick={onCancel}
                  className="w-full bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-amber-200 hover:text-amber-50 py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg font-medium transition-all duration-300 border border-amber-500/30 hover:border-amber-500/50 text-sm sm:text-base touch-manipulation"
                >
                  Volver al Menú
                </button>
              )}
            </div>
          </form>

          {/* Footer */}
          <div className="text-center mt-4 sm:mt-6 lg:mt-8 pt-3 sm:pt-4 lg:pt-6 border-t border-amber-500/20">
            <p className="text-amber-300 text-xs sm:text-sm">
              Acceso restringido • Solo personal autorizado
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
