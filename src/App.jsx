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

// Rota protegida exclusiva para Estudantes (Responsáveis não entram na trilha de estudos)
function ProtectedStudentRoute({ children }) {
  const { user, profile } = useApp()
  if (!user) return <Navigate to="/login" replace />
  if (profile?.role === 'guardian') return <Navigate to="/responsavel" replace />
  return <Layout>{children}</Layout>
}

// Rota protegida exclusiva para Responsáveis (Área da Família)
function ProtectedGuardianRoute({ children }) {
  const { user, profile } = useApp()
  if (!user) return <Navigate to="/login" replace />
  if (profile?.role === 'student') return <Navigate to="/trilha" replace />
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

        {/* Guardian portal (Exclusivo para Responsáveis) */}
        <Route path="/responsavel" element={<ProtectedGuardianRoute><PainelResponsavel /></ProtectedGuardianRoute>} />

        {/* Student & Learning routes (Exclusivo para Alunos) */}
        <Route path="/trilha" element={<ProtectedStudentRoute><Trilha /></ProtectedStudentRoute>} />
        <Route path="/licao/:id" element={<ProtectedStudentRoute><Licao /></ProtectedStudentRoute>} />
        <Route path="/biblioteca" element={<ProtectedStudentRoute><Biblioteca /></ProtectedStudentRoute>} />
        <Route path="/ranking" element={<ProtectedStudentRoute><Ranking /></ProtectedStudentRoute>} />
        <Route path="/conquistas" element={<ProtectedStudentRoute><Conquistas /></ProtectedStudentRoute>} />
        <Route path="/configuracoes" element={<ProtectedStudentRoute><Configuracoes /></ProtectedStudentRoute>} />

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
