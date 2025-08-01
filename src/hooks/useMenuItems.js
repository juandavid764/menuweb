import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { validateImageFile, generateUniqueFileName, BUCKET_CONFIG } from '../utils/fileUtils'

export const useMenuItems = () => {
  const [productos, setProductos] = useState([])
  const [categorias, setCategorias] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Función para obtener todas las categorías
  const fetchCategorias = async () => {
    try {
      const { data, error } = await supabase
        .from('categorias')
        .select('*')
        .order('nombre', { ascending: true })

      if (error) throw error
      setCategorias(data || [])
      return data || []
    } catch (err) {
      setError(err.message)
      return []
    }
  }

  // Función para obtener todos los productos con sus categorías
  const fetchProductos = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('productos')
        .select(`
          *,
          categoria:categoria_id (
            id,
            nombre
          )
        `)
        .order('id', { ascending: false })

      if (error) throw error
      setProductos(data || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Función para agregar un nuevo producto
  const addProducto = async (nombre, imageFile, categoriaId, price = 0) => {
    try {
      setLoading(true)
      
      // Validar archivo de imagen
      const validation = validateImageFile(imageFile)
      if (!validation.isValid) {
        throw new Error(validation.error)
      }
      
      // Subir imagen al storage
      const fileName = generateUniqueFileName(imageFile.name)
      const filePath = `productos/${fileName}`

      const { error: uploadError } = await supabase.storage
        .from(BUCKET_CONFIG.name)
        .upload(filePath, imageFile)

      if (uploadError) throw uploadError

      // Obtener URL pública de la imagen
      const { data: { publicUrl } } = supabase.storage
        .from(BUCKET_CONFIG.name)
        .getPublicUrl(filePath)

      // Insertar en la base de datos
      const { data, error } = await supabase
        .from('productos')
        .insert([
          {
            nombre,
            foto_url: publicUrl,
            foto_path: filePath,
            categoria_id: categoriaId,
            price: parseInt(price) || 0
          }
        ])
        .select(`
          *,
          categoria:categoria_id (
            id,
            nombre
          )
        `)

      if (error) throw error

      setProductos(prev => [data[0], ...prev])
      return data[0]
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Función para actualizar un producto
  const updateProducto = async (id, nombre, categoriaId, imageFile = null, price = 0) => {
    try {
      setLoading(true)
      let updateData = { 
        nombre, 
        categoria_id: categoriaId,
        price: parseInt(price) || 0
      }

      // Si hay una nueva imagen, subirla
      if (imageFile) {
        // Validar archivo de imagen
        const validation = validateImageFile(imageFile)
        if (!validation.isValid) {
          throw new Error(validation.error)
        }
        
        const fileName = generateUniqueFileName(imageFile.name)
        const filePath = `productos/${fileName}`

        const { error: uploadError } = await supabase.storage
          .from(BUCKET_CONFIG.name)
          .upload(filePath, imageFile)

        if (uploadError) throw uploadError

        const { data: { publicUrl } } = supabase.storage
          .from(BUCKET_CONFIG.name)
          .getPublicUrl(filePath)

        updateData.foto_url = publicUrl
        updateData.foto_path = filePath

        // Eliminar imagen anterior
        const producto = productos.find(p => p.id === id)
        if (producto?.foto_path) {
          await supabase.storage
            .from(BUCKET_CONFIG.name)
            .remove([producto.foto_path])
        }
      }

      const { data, error } = await supabase
        .from('productos')
        .update(updateData)
        .eq('id', id)
        .select(`
          *,
          categoria:categoria_id (
            id,
            nombre
          )
        `)

      if (error) throw error

      setProductos(prev => prev.map(producto => 
        producto.id === id ? data[0] : producto
      ))
      return data[0]
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Función para eliminar un producto
  const deleteProducto = async (id) => {
    try {
      setLoading(true)
      
      // Obtener el producto para eliminar la imagen
      const producto = productos.find(p => p.id === id)
      
      // Eliminar imagen del storage
      if (producto?.foto_path) {
        await supabase.storage
          .from(BUCKET_CONFIG.name)
          .remove([producto.foto_path])
      }

      // Eliminar de la base de datos
      const { error } = await supabase
        .from('productos')
        .delete()
        .eq('id', id)

      if (error) throw error

      setProductos(prev => prev.filter(producto => producto.id !== id))
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  // Función para agregar una nueva categoría
  const addCategoria = async (nombre) => {
    try {
      const { data, error } = await supabase
        .from('categorias')
        .insert([{ nombre }])
        .select()

      if (error) throw error

      setCategorias(prev => [...prev, data[0]].sort((a, b) => a.nombre.localeCompare(b.nombre)))
      return data[0]
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  // Función para obtener productos por categoría
  const getProductosByCategoria = (categoriaId) => {
    return productos.filter(producto => producto.categoria_id === categoriaId)
  }

  useEffect(() => {
    const initializeData = async () => {
      await fetchCategorias()
      await fetchProductos()
    }
    
    initializeData()
  }, [])

  return {
    productos,
    categorias,
    loading,
    error,
    addProducto,
    updateProducto,
    deleteProducto,
    addCategoria,
    getProductosByCategoria,
    refreshProductos: fetchProductos,
    refreshCategorias: fetchCategorias
  }
}
