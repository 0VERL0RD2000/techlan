import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'

import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'

import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import ContactPage from './pages/ContactPage'
import StorePage from './pages/StorePage'

import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ClientPanelPage from './pages/ClientPanelPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import AdminTicketsPage from './pages/AdminTicketsPage'
import TicketHistoryPage from './pages/TicketHistoryPage'
import TicketHistoryDetailPage from './pages/TicketHistoryDetailPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/sobre-nosotros" element={<AboutPage />} />
        <Route path="/servicios" element={<ServicesPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="/tienda" element={<StorePage />} />

        <Route path="/login" element={<LoginPage />} />
        <Route path="/registro" element={<RegisterPage />} />

        <Route
          path="/panel"
          element={
            <ProtectedRoute>
              <ClientPanelPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/historico"
          element={
            <ProtectedRoute>
              <TicketHistoryPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ticket/:ticketId/historial"
          element={
            <ProtectedRoute>
              <TicketHistoryDetailPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <AdminRoute>
              <AdminDashboardPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/tickets"
          element={
            <AdminRoute>
              <AdminTicketsPage />
            </AdminRoute>
          }
        />

        <Route
          path="/admin/historico"
          element={
            <AdminRoute>
              <TicketHistoryPage />
            </AdminRoute>
          }
        />
      </Routes>
    </Layout>
  )
}