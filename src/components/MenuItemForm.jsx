import { useState, useRef } from 'react'
import { validateImageFile, formatFileSize } from '../utils/fileUtils'
import { Save, X, Plus, Upload, Image as ImageIcon } from 'lucide-react'

const ProductForm = ({ onSubmit, categorias, initialData = null, isEditing = false, onCancel, onAddCategoria }) => {
  const [nombre, setNombre] = useState(initialData?.nombre || '')
  const [price, setPrice] = useState(initialData?.price || '')
  const [categoriaId, setCategoriaId] = useState(initialData?.categoria_id || '')
  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState(initialData?.foto_url || null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showNewCategoria, setShowNewCategoria] = useState(false)
  const [newCategoriaNombre, setNewCategoriaNombre] = useState('')
  const fileInputRef = useRef(null)

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // Validar archivo usando la utilidad
      const validation = validateImageFile(file)
      if (!validation.isValid) {
        alert(validation.error)
        e.target.value = '' // Limpiar input
        return
      }
      
      setImageFile(file)
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!nombre.trim()) {
      alert('Por favor ingresa un nombre para el producto')
      return
    }

    if (!categoriaId) {
      alert('Por favor selecciona una categoría')
      return
    }

    if (!isEditing && !imageFile) {
      alert('Por favor selecciona una imagen')
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit(nombre.trim(), imageFile, parseInt(categoriaId), parseInt(price) || 0)
      // Reset form
      setNombre('')
      setPrice('')
      setCategoriaId('')
      setImageFile(null)
      setPreview(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error al guardar el producto')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleAddCategoria = async (e) => {
    e.preventDefault()
    if (!newCategoriaNombre.trim()) {
      alert('Por favor ingresa un nombre para la categoría')
      return
    }

    try {
      const newCategoria = await onAddCategoria(newCategoriaNombre.trim())
      setCategoriaId(newCategoria.id.toString())
      setNewCategoriaNombre('')
      setShowNewCategoria(false)
    } catch (error) {
      console.error('Error adding categoria:', error)
      alert('Error al agregar la categoría')
    }
  }

  return (
    <div className="bg-zinc-900 p-3 sm:p-4 lg:p-6 rounded-xl border border-amber-500/20">
      <h2 className="text-base sm:text-lg lg:text-xl font-semibold mb-3 sm:mb-4 lg:mb-6 text-amber-400">
        {isEditing ? 'Editar Producto' : 'Agregar Nuevo Producto'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 lg:space-y-6">
        <div>
          <label className="block text-xs sm:text-sm font-medium text-amber-200 mb-1.5 sm:mb-2">
            Nombre del Producto
          </label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 bg-zinc-800 border border-amber-500/30 rounded-lg text-amber-50 placeholder-amber-300/50 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 text-sm sm:text-base touch-manipulation"
            placeholder="Ej: Pizza Margherita"
            required
          />
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-amber-200 mb-1.5 sm:mb-2">
            Precio (COP)
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 bg-zinc-800 border border-amber-500/30 rounded-lg text-amber-50 placeholder-amber-300/50 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 text-sm sm:text-base touch-manipulation"
            placeholder="Ej: 15000"
            min="0"
          />
        </div>

        <div>
          <label className="block text-xs sm:text-sm font-medium text-amber-200 mb-1.5 sm:mb-2">
            Categoría
          </label>
          <div className="flex gap-2">
            <select
              value={categoriaId}
              onChange={(e) => setCategoriaId(e.target.value)}
              className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 bg-zinc-800 border border-amber-500/30 rounded-lg text-amber-50 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 text-sm sm:text-base touch-manipulation"
              required
            >
              <option value="">Selecciona una categoría</option>
              {categorias.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.nombre}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowNewCategoria(!showNewCategoria)}
              className="px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 text-amber-400 border border-amber-500/30 rounded-lg hover:bg-amber-500/10 active:scale-95 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm touch-manipulation"
            >
              <Plus size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="hidden xs:inline">{showNewCategoria ? 'Cancelar' : 'Nueva'}</span>
              <span className="xs:hidden">+</span>
            </button>
          </div>
        </div>

        {showNewCategoria && (
          <div className="bg-zinc-800 p-3 sm:p-4 rounded-lg border border-amber-500/20">
            <label className="block text-xs sm:text-sm font-medium text-amber-200 mb-1.5 sm:mb-2">
              Nueva Categoría
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCategoriaNombre}
                onChange={(e) => setNewCategoriaNombre(e.target.value)}
                className="flex-1 px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 bg-zinc-700 border border-amber-500/30 rounded-lg text-amber-50 placeholder-amber-300/50 focus:outline-none focus:border-amber-400 text-sm sm:text-base touch-manipulation"
                placeholder="Nombre de la categoría"
              />
              <button
                type="button"
                onClick={handleAddCategoria}
                className="px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 bg-amber-500 text-zinc-900 rounded-lg hover:bg-amber-400 active:scale-95 flex items-center gap-1 sm:gap-2 text-xs sm:text-sm touch-manipulation"
              >
                <Plus size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
                <span className="hidden xs:inline">Agregar</span>
                <span className="xs:hidden">+</span>
              </button>
            </div>
          </div>
        )}

        <div>
          <label className="block text-xs sm:text-sm font-medium text-amber-200 mb-1.5 sm:mb-2">
            Imagen del Producto
          </label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleImageChange}
            className="w-full px-3 sm:px-4 py-2 sm:py-2.5 lg:py-3 bg-zinc-800 border border-amber-500/30 rounded-lg text-amber-50 file:mr-2 sm:file:mr-4 file:py-1 sm:file:py-1.5 file:px-2 sm:file:px-3 file:rounded-md file:border-0 file:bg-amber-500 file:text-zinc-900 file:font-medium hover:file:bg-amber-400 file:text-xs sm:file:text-sm touch-manipulation"
          />
          <div className="text-xs text-amber-300 mt-1.5 sm:mt-2 space-y-1">
            {!isEditing && <p>* Requerido</p>}
            <p>• Formatos: JPEG, PNG, WebP</p>
            <p>• Máximo: 5MB</p>
          </div>
        </div>

        {preview && (
          <div>
            <label className="block text-xs sm:text-sm font-medium text-amber-200 mb-1.5 sm:mb-2">
              Vista Previa
            </label>
            <div className="space-y-2 sm:space-y-3">
              <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-32 lg:h-32 border border-amber-500/30 rounded-lg overflow-hidden mx-auto sm:mx-0">
                <img
                  src={preview}
                  alt="Vista previa"
                  className="w-full h-full object-cover"
                />
              </div>
              {imageFile && (
                <div className="text-xs text-amber-300 space-y-1">
                  <p>📁 {imageFile.name}</p>
                  <p>📏 {formatFileSize(imageFile.size)}</p>
                  <p>🎨 {imageFile.type}</p>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2 sm:pt-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-amber-500 text-zinc-900 py-2.5 sm:py-3 px-4 rounded-lg hover:bg-amber-400 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed font-medium flex items-center justify-center gap-2 text-sm sm:text-base touch-manipulation"
          >
            {isSubmitting ? (
              <>
                <div className="loading-spinner rounded-full h-4 w-4 border-2 border-zinc-900/30 border-t-zinc-900 flex-shrink-0"></div>
                <span>Guardando...</span>
              </>
            ) : (
              <>
                <Save size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
                {isEditing ? 'Actualizar' : 'Agregar'}
              </>
            )}
          </button>
          
          {isEditing && (
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2.5 sm:py-3 text-amber-300 border border-amber-500/30 rounded-lg hover:bg-amber-500/10 active:scale-95 flex items-center justify-center gap-2 text-sm sm:text-base touch-manipulation"
            >
              <X size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default ProductForm
