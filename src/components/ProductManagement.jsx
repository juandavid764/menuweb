import { useState } from 'react'
import ProductForm from './MenuItemForm'
import ProductsList from './MenuItemsList'
import UserManagement from './UserManagement'
import { useMenuItems } from '../hooks/useMenuItems'
import { Crown, LogOut, UserPlus, Plus, Users, Settings } from 'lucide-react'

const ProductManagement = ({ user, onLogout }) => {
  const { 
    productos, 
    categorias, 
    loading, 
    error, 
    addProducto, 
    updateProducto, 
    deleteProducto, 
    addCategoria 
  } = useMenuItems()
  
  const [editingProduct, setEditingProduct] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [showUserManagement, setShowUserManagement] = useState(false)

  const handleAddProduct = async (nombre, imageFile, categoriaId, price) => {
    await addProducto(nombre, imageFile, categoriaId, price)
    setShowForm(false)
  }

  const handleUpdateProduct = async (nombre, imageFile, categoriaId, price) => {
    await updateProducto(editingProduct.id, nombre, categoriaId, imageFile, price)
    setEditingProduct(null)
  }

  const handleEditProduct = (producto) => {
    setEditingProduct(producto)
    setShowForm(false)
  }

  const handleCancelEdit = () => {
    setEditingProduct(null)
  }

  const handleAddCategoria = async (nombre) => {
    return await addCategoria(nombre)
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h2 className="text-xl font-semibold text-amber-200 mb-2">Error de Conexión</h2>
          <p className="text-amber-300 mb-4">No se pudo conectar con Supabase</p>
          <p className="text-sm text-amber-400 bg-zinc-800 p-3 rounded-md max-w-md mx-auto">{error}</p>
          <div className="mt-4 text-sm text-amber-300">
            <p className="mb-2">Verifica que:</p>
            <ul className="text-left space-y-1">
              <li>• Las variables de entorno estén configuradas en .env</li>
              <li>• Las tablas 'categorias' y 'productos' existan en Supabase</li>
              <li>• La tabla 'productos' tenga la columna 'foto_path'</li>
              <li>• El bucket 'productos-imagenes' esté creado en Storage</li>
              <li>• La tabla 'usuarios' exista para autenticación</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 lg:py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 sm:mb-6 gap-3 sm:gap-4">
          <div className="flex items-center">
            <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-amber-500 rounded-xl flex items-center justify-center mr-2 sm:mr-3">
              <Crown size={16} className="text-zinc-900 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-amber-400 leading-tight">
                Gestión de Productos
              </h1>
              <p className="text-xs sm:text-sm lg:text-base text-amber-200">
                Bienvenido, {user.user}
              </p>
            </div>
          </div>
          <div className="flex gap-2 sm:gap-3 justify-center sm:justify-end">
            <button
              onClick={() => setShowUserManagement(true)}
              className="bg-amber-500 text-zinc-900 px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg hover:bg-amber-400 active:scale-95 font-medium flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base touch-manipulation"
            >
              <Users size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="hidden xs:inline">Usuarios</span>
              <span className="xs:hidden">Users</span>
            </button>
            <button
              onClick={onLogout}
              className="bg-red-600 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg hover:bg-red-500 active:scale-95 font-medium flex items-center gap-1.5 sm:gap-2 text-sm sm:text-base touch-manipulation"
            >
              <LogOut size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="hidden xs:inline">Cerrar Sesión</span>
              <span className="xs:hidden">Salir</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-2 sm:gap-3 lg:gap-4 mb-4 sm:mb-6 max-w-2xl mx-auto">
          <div className="bg-zinc-900 p-3 sm:p-4 rounded-lg border border-amber-500/20 text-center">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-amber-400">{productos.length}</div>
            <div className="text-xs sm:text-sm text-amber-200">Productos</div>
          </div>
          <div className="bg-zinc-900 p-3 sm:p-4 rounded-lg border border-amber-500/20 text-center">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-amber-400">{categorias.length}</div>
            <div className="text-xs sm:text-sm text-amber-200">Categorías</div>
          </div>
          <div className="bg-zinc-900 p-3 sm:p-4 rounded-lg border border-amber-500/20 text-center">
            <div className="text-lg sm:text-xl lg:text-2xl font-bold text-amber-400">
              {productos.filter(p => p.foto_url).length}
            </div>
            <div className="text-xs sm:text-sm text-amber-200">Con Imagen</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center mb-4 sm:mb-6">
          {!showForm && !editingProduct && (
            <button
              onClick={() => setShowForm(true)}
              className="bg-amber-500 text-zinc-900 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg hover:bg-amber-400 active:scale-95 font-medium flex items-center gap-2 text-sm sm:text-base touch-manipulation"
            >
              <Plus size={16} className="sm:w-5 sm:h-5 flex-shrink-0" />
              <span className="hidden xs:inline">Agregar Nuevo Producto</span>
              <span className="xs:hidden">Nuevo Producto</span>
            </button>
          )}
        </div>

        {/* Form Section */}
        {(showForm || editingProduct) && (
          <div className="max-w-sm sm:max-w-md mx-auto mb-4 sm:mb-6">
            <ProductForm
              onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
              categorias={categorias}
              initialData={editingProduct}
              isEditing={!!editingProduct}
              onCancel={editingProduct ? handleCancelEdit : () => setShowForm(false)}
              onAddCategoria={handleAddCategoria}
            />
          </div>
        )}

        {/* Products List */}
        <div className="max-w-7xl mx-auto">
          <ProductsList
            productos={productos}
            categorias={categorias}
            loading={loading}
            onEdit={handleEditProduct}
            onDelete={deleteProducto}
          />
        </div>

        {/* Footer */}
        <div className="text-center mt-6 sm:mt-8 lg:mt-12 text-amber-300/60 text-xs sm:text-sm px-3 sm:px-4">
          <p>Sistema CRUD para gestión de menú con categorías • React + Supabase + Tailwind</p>
        </div>
      </div>

      {/* User Management Modal */}
      {showUserManagement && (
        <UserManagement
          currentUser={user}
          onClose={() => setShowUserManagement(false)}
        />
      )}
    </div>
  )
}

export default ProductManagement
