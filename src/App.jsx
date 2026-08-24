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
import PainelResponsavel from './pages/PainelResponsavel'

function ProtectedRoute({ children }) {
  const { user } = useApp()
  if (!user) return <Navigate to="/login" replace />
  return <Layout>{children}</Layout>
}

function ProtectedGuardianRoute({ children }) {
  const { user } = useApp()
  if (!user) return <Navigate to="/login" replace />
  return children
}

function AppRoutes() {
  const { user, profile } = useApp()

  const defaultRedirect = profile?.role === 'guardian' ? '/responsavel' : '/trilha'

  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public routes */}
        <Route path="/" element={user ? <Navigate to={defaultRedirect} replace /> : <Landing />} />
        <Route path="/login" element={user ? <Navigate to={defaultRedirect} replace /> : <Login />} />
        <Route path="/register" element={user ? <Navigate to={defaultRedirect} replace /> : <Register />} />
        <Route path="/planos" element={<Planos />} />

        {/* Guardian portal */}
        <Route path="/responsavel" element={<ProtectedGuardianRoute><PainelResponsavel /></ProtectedGuardianRoute>} />

        {/* Student & Learning routes */}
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
