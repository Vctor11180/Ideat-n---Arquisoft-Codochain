import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ProfileProvider } from './context/ProfileContext';
import { useProfile } from './context/ProfileContext';

// Shared Pages
import Login from './pages/shared/Login';
import SeleccionPerfil from './pages/shared/SeleccionPerfil';

// Vendedor Pages
import VendedorDashboard from './pages/vendedor/Dashboard';
import MisFacturas from './pages/vendedor/MisFacturas';
import TokenizarFactura from './pages/vendedor/TokenizarFactura';
import VendedorBilletera from './pages/vendedor/Billetera';
import VendedorAyuda from './pages/vendedor/Ayuda';

// Comprador Pages
import CompradorDashboard from './pages/comprador/Dashboard';
import Marketplace from './pages/comprador/Marketplace';
import MisInversiones from './pages/comprador/MisInversiones';
import CompradorBilletera from './pages/comprador/Billetera';
import CompradorAyuda from './pages/comprador/Ayuda';

// Protected Route Component
function ProtectedRoute({ 
  children, 
  requiredProfile 
}: { 
  children: React.ReactNode; 
  requiredProfile: 'vendedor' | 'comprador' 
}) {
  const { profile } = useProfile();

  if (!profile) {
    return <Navigate to="/shared/seleccion-perfil" replace />;
  }

  if (profile !== requiredProfile) {
    return <Navigate to={`/${requiredProfile === 'vendedor' ? 'vendedor' : 'comprador'}`} replace />;
  }

  return <>{children}</>;
}

function App() {
  return (
    <ProfileProvider>
      <BrowserRouter>
        <Routes>
          {/* Root redirect */}
          <Route path="/" element={<Navigate to="/shared/login" replace />} />
          
          {/* Shared routes */}
          <Route path="/shared/login" element={<Login />} />
          <Route path="/shared/seleccion-perfil" element={<SeleccionPerfil />} />
          
          {/* Vendedor routes */}
          <Route 
            path="/vendedor" 
            element={
              <ProtectedRoute requiredProfile="vendedor">
                <VendedorDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/vendedor/mis-facturas" 
            element={
              <ProtectedRoute requiredProfile="vendedor">
                <MisFacturas />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/vendedor/tokenizar-factura" 
            element={
              <ProtectedRoute requiredProfile="vendedor">
                <TokenizarFactura />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/vendedor/billetera" 
            element={
              <ProtectedRoute requiredProfile="vendedor">
                <VendedorBilletera />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/vendedor/ayuda" 
            element={
              <ProtectedRoute requiredProfile="vendedor">
                <VendedorAyuda />
              </ProtectedRoute>
            } 
          />
          
          {/* Comprador routes */}
          <Route 
            path="/comprador" 
            element={
              <ProtectedRoute requiredProfile="comprador">
                <CompradorDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/comprador/marketplace" 
            element={
              <ProtectedRoute requiredProfile="comprador">
                <Marketplace />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/comprador/mis-inversiones" 
            element={
              <ProtectedRoute requiredProfile="comprador">
                <MisInversiones />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/comprador/billetera" 
            element={
              <ProtectedRoute requiredProfile="comprador">
                <CompradorBilletera />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/comprador/ayuda" 
            element={
              <ProtectedRoute requiredProfile="comprador">
                <CompradorAyuda />
              </ProtectedRoute>
            } 
          />
          
          {/* 404 */}
          <Route path="*" element={<Navigate to="/shared/login" replace />} />
        </Routes>
      </BrowserRouter>
    </ProfileProvider>
  );
}

export default App;

