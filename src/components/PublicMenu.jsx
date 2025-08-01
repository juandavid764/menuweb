import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import ProductCard from './ProductCard'
import { Wine, Coffee, Zap, Sparkles, Crown, Settings } from 'lucide-react'

const PublicMenu = ({ onAccessAdmin }) => {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      setLoading(true)
      
      // Obtener categorías
      const { data: categoriasData } = await supabase
        .from('categorias')
        .select('*')
        .order('nombre', { ascending: true })

      // Obtener productos con categorías
      const { data: productosData } = await supabase
        .from('productos')
        .select(`
          *,
          categoria:categoria_id (
            id,
            nombre
          )
        `)
        .order('id', { ascending: true })

      setCategorias(categoriasData || [])
      setProductos(productosData || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = selectedCategory === 'all' 
    ? productos 
    : productos.filter(producto => producto.categoria_id === selectedCategory)

  const groupedProducts = categorias.reduce((acc, categoria) => {
    acc[categoria.id] = productos.filter(producto => producto.categoria_id === categoria.id)
    return acc
  }, {})

  const getCategoryIcon = (categoryName) => {
    const name = categoryName?.toLowerCase() || ''
    if (name.includes('bebida') || name.includes('drink')) return <Wine size={20} />
    if (name.includes('shot') || name.includes('trago')) return <Zap size={20} />
    if (name.includes('cóctel') || name.includes('cocktail')) return <Sparkles size={20} />
    if (name.includes('café') || name.includes('coffee')) return <Coffee size={20} />
    return <Wine size={20} />
  }

  const getCategoryGradient = (categoryName) => {
    const name = categoryName?.toLowerCase() || ''
    if (name.includes('shot') || name.includes('trago')) return 'bg-amber-600'
    if (name.includes('cóctel') || name.includes('cocktail')) return 'bg-yellow-600'
    if (name.includes('premium') || name.includes('vip')) return 'bg-amber-500'
    return 'bg-amber-500'
  }

  if (loading) {
    return (
      <div className="min-h-[100dvh] bg-zinc-950 flex items-center justify-center p-4">
        <div className="text-center w-full max-w-xs mx-auto">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 sm:mb-8">
            <div className="absolute inset-0 rounded-full border-4 border-amber-500/20"></div>
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-amber-500 loading-spinner"></div>
          </div>
          <p className="text-amber-200 text-lg sm:text-xl font-medium leading-relaxed">Cargando menú...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-amber-50">
      {/* Header principal */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-amber-950/20 to-zinc-950"></div>
        
        <div className="relative">
          {/* Botón de acceso */}
          {onAccessAdmin && (
            <button
              onClick={onAccessAdmin}
              className="fixed top-3 right-3 z-50 bg-amber-500 hover:bg-amber-400 text-zinc-900 p-2.5 sm:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-105 active:scale-95 touch-manipulation"
              aria-label="Acceso de administrador"
            >
              <Settings size={18} className="sm:w-5 sm:h-5" />
            </button>
          )}

          {/* Header del club */}
          <div className="container mx-auto px-4 py-8 sm:py-12 lg:py-16 text-center">
            
            <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 text-amber-400 leading-tight">
              OPPORTUNITY MUSIC
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-amber-200 max-w-2xl mx-auto px-2 sm:px-4">
              Experiencias premium y sabores únicos
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 sm:py-12">
        {/* Filtros de categoría */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-6 sm:mb-8 px-3">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 sm:gap-2 min-w-0 ${
              selectedCategory === 'all'
                ? 'bg-amber-500 text-zinc-900 shadow-lg'
                : 'bg-zinc-800 text-amber-200 hover:text-amber-50 hover:bg-zinc-700 border border-amber-500/30'
            }`}
          >
            <Sparkles size={14} className="sm:w-4 sm:h-4 flex-shrink-0" />
            <span className="whitespace-nowrap">Todas</span>
          </button>
          {categorias.map(categoria => (
            <button
              key={categoria.id}
              onClick={() => setSelectedCategory(categoria.id)}
              className={`px-3 sm:px-6 py-2.5 sm:py-3 rounded-lg font-medium text-xs sm:text-sm uppercase tracking-wider transition-all duration-300 flex items-center gap-1.5 sm:gap-2 min-w-0 ${
                selectedCategory === categoria.id
                  ? `${getCategoryGradient(categoria.nombre)} text-zinc-900 shadow-lg`
                  : 'bg-zinc-800 text-amber-200 hover:text-amber-50 hover:bg-zinc-700 border border-amber-500/30'
              }`}
            >
              <span className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0">{getCategoryIcon(categoria.nombre)}</span>
              <span className="whitespace-nowrap text-ellipsis overflow-hidden max-w-[6rem] sm:max-w-none" title={categoria.nombre}>
                {categoria.nombre}
              </span>
            </button>
          ))}
        </div>

        {/* Separador visual */}
        <div className="flex items-center justify-center my-4 sm:my-6 md:my-8 px-4">
          <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent flex-1 max-w-20 sm:max-w-32"></div>
          <div className="mx-2 sm:mx-4">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-amber-500 rounded-full opacity-60"></div>
          </div>
          <div className="h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent flex-1 max-w-20 sm:max-w-32"></div>
        </div>

        {/* Vista por categorías */}
        {selectedCategory === 'all' ? (
          <div className="space-y-12 sm:space-y-16 lg:space-y-20">{categorias.map(categoria => {
              const productosCategoria = groupedProducts[categoria.id] || []
              if (productosCategoria.length === 0) return null

              return (
                <div key={categoria.id} className="relative">
                  {/* Separador sutil entre categorías (excepto la primera) */}
                  {categoria.id !== categorias[0]?.id && (
                    <div className="flex items-center justify-center mb-8 sm:mb-12 lg:mb-16">
                      <div className="h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent flex-1 max-w-24 sm:max-w-40"></div>
                      <div className="mx-4 sm:mx-6">
                        <div className="w-1 h-1 bg-amber-500/40 rounded-full"></div>
                      </div>
                      <div className="h-px bg-gradient-to-r from-transparent via-amber-500/20 to-transparent flex-1 max-w-24 sm:max-w-40"></div>
                    </div>
                  )}
                  
                  {/* Título de categoría */}
                  <div className="text-center mb-6 sm:mb-8 lg:mb-10">
                    <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-4 px-4">
                      <div className="h-px bg-amber-500/30 flex-1 max-w-12 sm:max-w-24"></div>
                      <div className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2 sm:py-3 rounded-lg ${getCategoryGradient(categoria.nombre)}`}>
                        <span className="text-zinc-900 w-4 h-4 sm:w-5 sm:h-5">{getCategoryIcon(categoria.nombre)}</span>
                        <h2 className="text-base sm:text-xl font-bold text-zinc-900 uppercase tracking-wider">
                          {categoria.nombre}
                        </h2>
                      </div>
                      <div className="h-px bg-amber-500/30 flex-1 max-w-12 sm:max-w-24"></div>
                    </div>
                  </div>
                  
                  {/* Grid de productos */}
                  <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8 lg:mb-12">
                    {productosCategoria.map((producto) => (
                      <ProductCard
                        key={producto.id}
                        producto={producto}
                        showActions={false}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          /* Vista filtrada */
          <div>
            <div className="text-center mb-4 sm:mb-6">
              <div className="flex items-center justify-center gap-2 sm:gap-4 mb-3 sm:mb-4 px-4">
                <div className="h-px bg-amber-500/30 flex-1 max-w-12 sm:max-w-24"></div>
                <div className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2 sm:py-3 rounded-lg ${getCategoryGradient(categorias.find(c => c.id === selectedCategory)?.nombre)}`}>
                  <span className="text-zinc-900 w-4 h-4 sm:w-5 sm:h-5">{getCategoryIcon(categorias.find(c => c.id === selectedCategory)?.nombre)}</span>
                  <h2 className="text-base sm:text-xl font-bold text-zinc-900 uppercase tracking-wider">
                    {categorias.find(c => c.id === selectedCategory)?.nombre || 'Productos'}
                  </h2>
                </div>
                <div className="h-px bg-amber-500/30 flex-1 max-w-12 sm:max-w-24"></div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              {filteredProducts.map(producto => (
                <ProductCard
                  key={producto.id}
                  producto={producto}
                  showActions={false}
                />
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-amber-500/20">
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <div className="h-px bg-amber-500/30 flex-1 max-w-8 sm:max-w-16"></div>
            <Crown size={16} className="text-amber-500 sm:w-5 sm:h-5" />
            <div className="h-px bg-amber-500/30 flex-1 max-w-8 sm:max-w-16"></div>
          </div>
          <p className="text-amber-300 text-sm sm:text-base lg:text-lg px-3 sm:px-4">
            © 2025 Opportunity Music • Experiencias Premium
          </p>
        </footer>
      </div>
    </div>
  )
}

export default PublicMenu
