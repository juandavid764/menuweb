import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { Users, UserPlus, Edit3, Trash2, X, Save, Crown } from 'lucide-react'

const UserManagement = ({ currentUser, onClose }) => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [formData, setFormData] = useState({
    user: '',
    password: ''
  })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .order('id', { ascending: true })

      if (error) throw error
      setUsers(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      if (editingUser) {
        // Actualizar usuario existente
        const { error } = await supabase
          .from('usuarios')
          .update({
            user: formData.user,
            password: formData.password
          })
          .eq('id', editingUser.id)

        if (error) throw error
      } else {
        // Crear nuevo usuario
        const { error } = await supabase
          .from('usuarios')
          .insert([{
            user: formData.user,
            password: formData.password
          }])

        if (error) throw error
      }

      setFormData({ user: '', password: '' })
      setEditingUser(null)
      setShowForm(false)
      fetchUsers()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleEdit = (user) => {
    setFormData({
      user: user.user,
      password: user.password
    })
    setEditingUser(user)
    setShowForm(true)
  }

  const handleDelete = async (userId) => {
    if (!confirm('¿Estás seguro de eliminar este usuario?')) return

    try {
      const { error } = await supabase
        .from('usuarios')
        .delete()
        .eq('id', userId)

      if (error) throw error
      fetchUsers()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-zinc-900 rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-amber-500/20">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <Crown size={24} className="text-amber-400" />
            <h2 className="text-2xl font-bold text-amber-400">Gestión de Usuarios</h2>
          </div>
          <button
            onClick={onClose}
            className="text-amber-300 hover:text-amber-400 p-2"
          >
            <X size={24} />
          </button>
        </div>

        {error && (
          <div className="bg-red-600/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {!showForm ? (
          <div>
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Users size={20} className="text-amber-400" />
                <h3 className="text-lg font-semibold text-amber-400">Lista de Usuarios</h3>
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="bg-amber-500 text-zinc-900 px-4 py-2 rounded-lg hover:bg-amber-400 font-medium flex items-center gap-2"
              >
                <UserPlus size={16} />
                Agregar Usuario
              </button>
            </div>

            {loading ? (
              <div className="loading-container py-4 sm:py-6">
                <div className="text-center">
                  <div className="loading-spinner rounded-full h-8 w-8 sm:h-10 sm:w-10 border-2 sm:border-3 border-amber-500/30 border-t-amber-500 mx-auto mb-3 sm:mb-4"></div>
                  <p className="text-amber-300 text-sm sm:text-base font-medium">Cargando usuarios...</p>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full table-auto">
                  <thead className="bg-zinc-800">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-amber-400">ID</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-amber-400">Usuario</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-amber-400">Contraseña</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-amber-400">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-amber-500/20">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-zinc-800/50">
                        <td className="px-4 py-3 text-sm text-amber-50">{user.id}</td>
                        <td className="px-4 py-3 text-sm text-amber-50">{user.user}</td>
                        <td className="px-4 py-3 text-sm text-amber-300">{'*'.repeat(user.password?.length || 0)}</td>
                        <td className="px-4 py-3 text-sm">
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEdit(user)}
                              className="text-amber-400 hover:text-amber-300 flex items-center gap-1"
                            >
                              <Edit3 size={14} />
                              Editar
                            </button>
                            {user.id !== currentUser.id && (
                              <button
                                onClick={() => handleDelete(user.id)}
                                className="text-red-400 hover:text-red-300 flex items-center gap-1"
                              >
                                <Trash2 size={14} />
                                Eliminar
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <h3 className="text-lg font-semibold mb-4 text-amber-400">
              {editingUser ? 'Editar Usuario' : 'Agregar Nuevo Usuario'}
            </h3>

            <div>
              <label className="block text-sm font-medium text-amber-200 mb-2">
                Usuario
              </label>
              <input
                type="text"
                name="user"
                value={formData.user}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-zinc-800 border border-amber-500/30 rounded-lg text-amber-50 placeholder-amber-300/50 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-amber-200 mb-2">
                Contraseña
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 bg-zinc-800 border border-amber-500/30 rounded-lg text-amber-50 placeholder-amber-300/50 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="bg-amber-500 text-zinc-900 px-6 py-3 rounded-lg hover:bg-amber-400 font-medium flex items-center gap-2"
              >
                <Save size={16} />
                {editingUser ? 'Actualizar' : 'Crear'} Usuario
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setEditingUser(null)
                  setFormData({ user: '', password: '' })
                }}
                className="bg-zinc-800 text-amber-200 px-6 py-3 rounded-lg hover:bg-zinc-700 border border-amber-500/30 flex items-center gap-2"
              >
                <X size={16} />
                Cancelar
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default UserManagement
