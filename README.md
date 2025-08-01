# Sistema de Menú Web - Opportunity Music

Sistema web completo para gestión de menú con dos secciones principales:
- **Menú público**: Visualización del menú para clientes
- **Gestión de productos**: Panel administrativo para gestión de productos y categorías

## Características

### Menú Público
- Vista del menú organizado por categorías
- Filtros por categoría
- Diseño responsive
- Logo del negocio integrado
- Acceso sin autenticación

### Gestión de Productos (Autenticado)
- CRUD completo de productos
- Gestión de categorías
- Gestión de usuarios
- Subida de imágenes
- Estadísticas del inventario
- Sistema de autenticación

## Tecnologías

- **Frontend**: React + Vite + Tailwind CSS
- **Backend**: Supabase (Base de datos + Storage + Autenticación)
- **Autenticación**: Sistema personalizado con tabla usuarios

## Configuración

### 1. Variables de entorno
Crea un archivo `.env` con:
```
VITE_SUPABASE_URL=tu_supabase_url
VITE_SUPABASE_ANON_KEY=tu_supabase_anon_key
```

### 2. Base de datos
Ejecuta los scripts SQL del archivo `DATABASE_SETUP.md` para crear:
- Tabla `usuarios` para autenticación
- Políticas de Row Level Security
- Configuración del Storage

### 3. Instalación
```bash
npm install
npm run dev
```

## Estructura del Proyecto

```
src/
├── components/
│   ├── Navigation.jsx          # Navegador principal
│   ├── PublicMenu.jsx          # Menú público
│   ├── Login.jsx               # Formulario de login
│   ├── ProductManagement.jsx   # Gestión de productos
│   ├── UserManagement.jsx      # Gestión de usuarios
│   ├── MenuItemForm.jsx        # Formulario de productos
│   └── MenuItemsList.jsx       # Lista de productos
├── hooks/
│   └── useMenuItems.js         # Hook para manejo de datos
├── lib/
│   └── supabase.js            # Configuración de Supabase
└── utils/
    └── fileUtils.js           # Utilidades para archivos
```

## Uso

### Acceso Público
- La aplicación inicia mostrando el menú público
- Los usuarios pueden navegar por categorías
- No se requiere autenticación

### Acceso Administrativo
1. Hacer clic en el botón flotante de configuración (esquina inferior derecha)
2. Ingresar credenciales:
   - **Usuario**: `admin`
   - **Contraseña**: `admin123`
3. Acceder al panel de gestión de productos

### Funcionalidades Administrativas
- Agregar nuevos productos con imágenes
- Editar productos existentes
- Eliminar productos
- Crear nuevas categorías
- Gestionar usuarios
- Ver estadísticas del inventario

## Base de Datos

### Tablas principales:
- `usuarios`: Autenticación del sistema (id, user, password)
- `productos`: Información de productos del menú (incluye price)
- `categorias`: Categorías para organizar productos

### Storage:
- Bucket `productos-imagenes`: Almacenamiento de imágenes de productos

## Seguridad

- Row Level Security (RLS) habilitado
- Acceso público solo para lectura del menú
- Autenticación requerida para gestión
- Políticas granulares de acceso

## Desarrollo

### Scripts disponibles:
- `npm run dev`: Servidor de desarrollo
- `npm run build`: Construcción para producción
- `npm run preview`: Preview de la construcción

### Personalización:
- Logo: Reemplazar `/public/logo.jpg`
- Estilos: Modificar clases de Tailwind CSS
- Autenticación: Extender tabla usuarios según necesidades
