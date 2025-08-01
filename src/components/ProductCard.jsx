import { useState } from 'react'
import { Eye, EyeOff, Edit3, Trash2 } from 'lucide-react'

const ProductCard = ({ producto, showActions = false, onEdit, onDelete }) => {
  const [showImage, setShowImage] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleImageToggle = () => {
    setShowImage(!showImage)
  }

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  const handleDelete = async () => {
    if (window.confirm(`¿Estás seguro de que quieres eliminar "${producto.nombre}"?`)) {
      setIsDeleting(true)
      try {
        await onDelete(producto.id)
      } catch (error) {
        console.error('Error deleting producto:', error)
        alert('Error al eliminar el producto')
      } finally {
        setIsDeleting(false)
      }
    }
  }

  return (
    <div className={`bg-zinc-900 rounded-xl border border-amber-500/20 transition-all duration-300 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-500/10 ${isDeleting ? 'opacity-60 pointer-events-none' : ''}`}>
      <div className="p-3 sm:p-4 lg:p-5">
        {/* Nombre del producto */}
        <h3 className="font-medium text-sm sm:text-base lg:text-lg text-amber-50 mb-2 sm:mb-3 line-clamp-2 leading-tight">
          {producto.nombre}
        </h3>
        
        {/* Precio */}
        <div className="mb-3 sm:mb-4">
          <span className="text-lg sm:text-xl lg:text-2xl font-bold text-amber-400">
            ${producto.price ? Math.round(parseFloat(producto.price)).toLocaleString('es-CO') : '0'}
          </span>
        </div>

        {/* Botón para mostrar imagen */}
        <button
          onClick={handleImageToggle}
          className="w-full bg-zinc-800 hover:bg-amber-500/10 text-amber-50 py-2 sm:py-2.5 px-3 sm:px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 border border-amber-500/30 hover:border-amber-400/50 active:scale-[0.98] touch-manipulation"
        >
          {showImage ? <EyeOff size={14} className="sm:w-4 sm:h-4 flex-shrink-0" /> : <Eye size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />}
          <span className="text-xs sm:text-sm font-medium">
            {showImage ? 'Ocultar' : 'Ver imagen'}
          </span>
        </button>

        {/* Botones de acción */}
        {showActions && (
          <div className="flex gap-2 mt-3 sm:mt-4">
            <button
              onClick={() => onEdit(producto)}
              className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-900 py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-1 sm:gap-1.5 font-medium active:scale-[0.98] touch-manipulation"
            >
              <Edit3 size={12} className="sm:w-[14px] sm:h-[14px] flex-shrink-0" />
              <span className="text-xs sm:text-sm">Editar</span>
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex-1 bg-red-600 hover:bg-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg transition-all duration-300 flex items-center justify-center gap-1 sm:gap-1.5 font-medium active:scale-[0.98] touch-manipulation"
            >
              {isDeleting ? (
                <>
                  <div className="loading-spinner rounded-full h-3 w-3 sm:h-3.5 sm:w-3.5 border-2 border-white/30 border-t-white flex-shrink-0"></div>
                  <span className="text-xs sm:text-sm">Eliminando...</span>
                </>
              ) : (
                <>
                  <Trash2 size={12} className="sm:w-[14px] sm:h-[14px] flex-shrink-0" />
                  <span className="text-xs sm:text-sm">Eliminar</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Imagen expandible */}
      {showImage && (
        <div className="border-t border-amber-500/20 bg-zinc-800">
          {producto.foto_url ? (
            <div className="relative">
              {/* Loading placeholder */}
              {!imageLoaded && (
                <div className="w-full aspect-square bg-zinc-800 animate-pulse flex items-center justify-center">
                  <div className="loading-spinner rounded-full h-5 w-5 sm:h-6 sm:w-6 border-2 border-amber-400/30 border-t-amber-400"></div>
                </div>
              )}
              
              {/* Imagen real */}
              <img
                src={producto.foto_url}
                alt={producto.nombre}
                className={`w-full aspect-square object-cover transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-100' : 'opacity-0'
                }`}
                onLoad={handleImageLoad}
                loading="lazy"
              />
            </div>
          ) : (
            <div className="w-full aspect-square bg-zinc-800 flex flex-col items-center justify-center text-amber-300">
              <div className="text-xl sm:text-2xl md:text-3xl mb-1">📷</div>
              <span className="text-xs">Sin imagen</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ProductCard
