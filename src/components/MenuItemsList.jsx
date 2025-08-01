import { useState } from 'react'
import ProductCard from './ProductCard'
import { Filter } from 'lucide-react'

const CategoriaSection = ({ categoria, productos, onEdit, onDelete }) => {
  if (productos.length === 0) return null

  return (
    <div className="mb-6 sm:mb-8">
      <h3 className="text-lg sm:text-xl font-semibold text-amber-400 mb-3 sm:mb-4 flex items-center">
        <span className="bg-amber-500 text-zinc-900 px-2 sm:px-3 py-1 rounded-lg mr-2 sm:mr-3 font-bold text-sm sm:text-base">
          {productos.length}
        </span>
        {categoria?.nombre || 'Sin Categoría'}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2 sm:gap-4 lg:gap-6">
        {productos.map((producto) => (
          <ProductCard
            key={producto.id}
            producto={producto}
            showActions={true}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}

const ProductsList = ({ productos, categorias, loading, onEdit, onDelete }) => {
  const [filtroCategoria, setFiltroCategoria] = useState('')

  if (loading) {
    return (
      <div className="loading-container py-4 sm:py-6">
        <div className="text-center">
          <div className="loading-spinner rounded-full h-8 w-8 sm:h-10 sm:w-10 border-2 sm:border-3 border-amber-500/30 border-t-amber-500 mx-auto mb-3 sm:mb-4"></div>
          <p className="text-amber-300 text-sm sm:text-base font-medium">Cargando productos...</p>
        </div>
      </div>
    )
  }

  if (productos.length === 0) {
    return (
      <div className="text-center py-6 sm:py-8">
        <div className="text-amber-400 text-4xl sm:text-6xl mb-3 sm:mb-4">🍽️</div>
        <h3 className="text-base sm:text-lg font-medium text-amber-300 mb-2">No hay productos en el menú</h3>
        <p className="text-amber-400 text-sm sm:text-base">Agrega tu primer producto para comenzar</p>
      </div>
    )
  }

  // Filtrar productos si hay filtro activo
  const productosFiltrados = filtroCategoria 
    ? productos.filter(p => p.categoria_id?.toString() === filtroCategoria)
    : productos

  // Agrupar productos por categoría
  const productosAgrupados = categorias.reduce((acc, categoria) => {
    acc[categoria.id] = {
      categoria,
      productos: productosFiltrados.filter(p => p.categoria_id === categoria.id)
    }
    return acc
  }, {})

  // Productos sin categoría
  const productosSinCategoria = productosFiltrados.filter(p => !p.categoria_id)

  return (
    <div>
      {/* Filtros */}
      {categorias.length > 0 && (
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <Filter size={16} className="text-amber-400 sm:w-5 sm:h-5" />
            <h3 className="text-base sm:text-lg font-medium text-amber-400">Filtrar por categoría</h3>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
            <button
              onClick={() => setFiltroCategoria('')}
              className={`px-3 sm:px-4 py-2 rounded-lg transition-colors text-xs sm:text-sm active:scale-95 touch-manipulation ${
                filtroCategoria === '' 
                  ? 'bg-amber-500 text-zinc-900 font-medium' 
                  : 'bg-zinc-800 text-amber-200 hover:bg-zinc-700 border border-amber-500/30'
              }`}
            >
              Todas ({productos.length})
            </button>
            {categorias.map((categoria) => {
              const count = productos.filter(p => p.categoria_id === categoria.id).length
              if (count === 0) return null
              
              return (
                <button
                  key={categoria.id}
                  onClick={() => setFiltroCategoria(categoria.id.toString())}
                  className={`px-3 sm:px-4 py-2 rounded-lg transition-colors text-xs sm:text-sm active:scale-95 touch-manipulation ${
                    filtroCategoria === categoria.id.toString()
                      ? 'bg-amber-500 text-zinc-900 font-medium' 
                      : 'bg-zinc-800 text-amber-200 hover:bg-zinc-700 border border-amber-500/30'
                  }`}
                >
                  {categoria.nombre} ({count})
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Mostrar productos por categoría */}
      {Object.values(productosAgrupados).map(({ categoria, productos }) => (
        <CategoriaSection
          key={categoria.id}
          categoria={categoria}
          productos={productos}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}

      {/* Productos sin categoría */}
      {productosSinCategoria.length > 0 && (
        <CategoriaSection
          categoria={{ nombre: 'Sin Categoría' }}
          productos={productosSinCategoria}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
    </div>
  )
}

export default ProductsList
