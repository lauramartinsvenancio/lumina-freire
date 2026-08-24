import { Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import { Layout } from './components/Layout'
import { ScrollToTop } from './components/ScrollToTop'

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Planos from './pages/Planos'
import Trilha from './pages/Trilha'
import Licao from './pages/Licao'
import Biblioteca from './pages/Biblioteca'
import Ranking from './pages/Ranking'
import Conquistas from './pages/Conquistas'
import Configuracoes from './pages/Configuracoes'

function ProtectedRoute({ children }) {
  const { user } = useApp()
  if (!user) return <Navigate to="/login" replace />
  return <Layout>{children}</Layout>
}

function AppRoutes() {
  const { user } = useApp()

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={user ? <Navigate to="/trilha" replace /> : <Landing />} />
        <Route path="/login" element={user ? <Navigate to="/trilha" replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to="/trilha" replace /> : <Register />} />
        <Route path="/planos" element={<Planos />} />

        {/* Protected routes */}
        <Route path="/trilha" element={<ProtectedRoute><Trilha /></ProtectedRoute>} />
        <Route path="/licao/:id" element={<ProtectedRoute><Licao /></ProtectedRoute>} />
        <Route path="/biblioteca" element={<ProtectedRoute><Biblioteca /></ProtectedRoute>} />
        <Route path="/ranking" element={<ProtectedRoute><Ranking /></ProtectedRoute>} />
        <Route path="/conquistas" element={<ProtectedRoute><Conquistas /></ProtectedRoute>} />
        <Route path="/configuracoes" element={<ProtectedRoute><Configuracoes /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  )
}
