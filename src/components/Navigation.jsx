import { useState } from 'react'
import Login from './Login'
import ProductManagement from './ProductManagement'
import PublicMenu from './PublicMenu'

const Navigation = () => {
  const [currentView, setCurrentView] = useState('menu') // 'menu' | 'login' | 'management'
  const [user, setUser] = useState(null)

  const handleLogin = (userData) => {
    setUser(userData)
    setCurrentView('management')
  }

  const handleLogout = () => {
    setUser(null)
    setCurrentView('menu')
  }

  const navigateToLogin = () => {
    setCurrentView('login')
  }

  const navigateToMenu = () => {
    setCurrentView('menu')
  }

  if (currentView === 'login') {
    return <Login onLogin={handleLogin} onCancel={navigateToMenu} />
  }

  if (currentView === 'management' && user) {
    return <ProductManagement user={user} onLogout={handleLogout} />
  }

  // Vista del menú público
  return <PublicMenu onAccessAdmin={navigateToLogin} />
}

export default Navigation
