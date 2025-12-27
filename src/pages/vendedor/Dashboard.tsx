import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { formatCurrency } from '../../utils/format';
import { useProfile } from '../../context/ProfileContext';
import { Storage } from '../../utils/storage';
import { accountExists } from '../../services/stellar';

export default function VendedorDashboard() {
  const { profile, walletAddress } = useProfile();
  // Verificar PRIMERO si está en modo invitado
  const isGuestMode = Storage.isGuestMode();
  const address = isGuestMode ? 'GUEST_MODE' : (walletAddress || Storage.getWalletAddress() || 'GUEST_MODE');
  const [isRealWallet, setIsRealWallet] = useState(false);
  const [checkingWallet, setCheckingWallet] = useState(true);
  // Stats: mostrar datos mock solo en modo invitado
  const [stats, setStats] = useState(() => {
    // Inicializar con datos mock solo si no es wallet real (se actualizará después de verificar)
    return {
      totalFacturado: 45000,
      liquidezObtenida: 42750,
      facturasActivas: 3,
      comisionPromedio: 5,
    };
  });

  useEffect(() => {
    const checkWallet = async () => {
      // Si está en modo invitado, NO verificar wallet
      if (isGuestMode || address === 'GUEST_MODE') {
        setIsRealWallet(false);
        setCheckingWallet(false);
        return;
      }
      
      // Solo verificar wallet si NO es modo invitado
      if (address && address !== 'GUEST_MODE') {
        try {
          const exists = await accountExists(address);
          setIsRealWallet(exists);
          // Si es wallet real, resetear stats a 0
          if (exists) {
            setStats({
              totalFacturado: 0,
              liquidezObtenida: 0,
              facturasActivas: 0,
              comisionPromedio: 0,
            });
          }
        } catch (error) {
          setIsRealWallet(false);
        }
      } else {
        setIsRealWallet(false);
      }
      setCheckingWallet(false);
    };
    checkWallet();
  }, [address, isGuestMode]);

  if (profile !== 'vendedor') return null;

  return (
    <Layout profile="vendedor" currentPage="/vendedor">
      <Header
        title="Dashboard Vendedor"
        subtitle="Gestiona tus facturas y obtén liquidez inmediata"
      />
      <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
        {/* Banner para wallet real */}
        {!checkingWallet && isRealWallet && (
          <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-green-600 dark:text-green-400 text-[24px]">verified</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-green-800 dark:text-green-200 mb-1">
                  ✅ Wallet Verificada - Datos Reales
                </p>
                <p className="text-xs text-green-700 dark:text-green-300">
                  Estás viendo datos reales de la blockchain Stellar. Los datos de ejemplo solo aparecen en modo invitado.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Banner para modo invitado */}
        {!checkingWallet && !isRealWallet && address === 'GUEST_MODE' && (
          <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-yellow-600 dark:text-yellow-400 text-[24px]">info</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-yellow-800 dark:text-yellow-200 mb-1">
                  ⚠️ Modo Invitado - Datos de Ejemplo
                </p>
                <p className="text-xs text-yellow-700 dark:text-yellow-300">
                  Estás viendo datos de ejemplo. Conecta tu wallet Stellar para ver tus datos reales de la blockchain.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[28px]">receipt_long</span>
              </div>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Total Facturado</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">
              {isRealWallet ? formatCurrency(0) : formatCurrency(stats.totalFacturado)}
            </p>
            {!isRealWallet && <p className="text-xs text-fintech-green mt-2">↑ +12% este mes</p>}
            {isRealWallet && <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">No hay datos aún</p>}
          </div>

          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-fintech-green text-[28px]">paid</span>
              </div>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Liquidez Obtenida</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">
              {isRealWallet ? formatCurrency(0) : formatCurrency(stats.liquidezObtenida)}
            </p>
            {!isRealWallet && <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">95% del total</p>}
            {isRealWallet && <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">No hay datos aún</p>}
          </div>

          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[28px]">inventory</span>
              </div>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Facturas Activas</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">
              {isRealWallet ? 0 : stats.facturasActivas}
            </p>
            {!isRealWallet && <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">En marketplace</p>}
            {isRealWallet && <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">No hay datos aún</p>}
          </div>

          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-orange-600 dark:text-orange-400 text-[28px]">percent</span>
              </div>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Comisión Promedio</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">
              {isRealWallet ? '0%' : `${stats.comisionPromedio}%`}
            </p>
            {!isRealWallet && <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">Competitivo</p>}
            {isRealWallet && <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">No hay datos aún</p>}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 lg:p-8 text-white">
          <div className="flex items-center justify-between flex-col lg:flex-row gap-4">
            <div>
              <h3 className="text-xl lg:text-2xl font-bold mb-2">¿Necesitas liquidez inmediata?</h3>
              <p className="text-purple-100 mb-4">Tokeniza tu factura y obtén el dinero en minutos</p>
              <Link
                to="/vendedor/tokenizar-factura"
                className="inline-flex items-center gap-2 bg-white text-purple-600 px-6 py-3 rounded-lg font-bold hover:bg-purple-50 transition-colors"
              >
                <span className="material-symbols-outlined">upload</span>
                Tokenizar Nueva Factura
              </Link>
            </div>
            <div className="hidden lg:block">
              <div className="size-32 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-[64px]">receipt</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Invoices - Solo mostrar en modo invitado */}
        {!isRealWallet ? (
          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[#111418] dark:text-white">Tus Facturas Recientes</h3>
              <Link to="/vendedor/mis-facturas" className="text-sm text-primary hover:underline font-medium">
                Ver todas
              </Link>
            </div>
            
            <div className="overflow-x-auto table-responsive">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-[#dbe0e6] dark:border-[#2d3748]">
                    <th className="text-left py-3 px-4 text-sm font-medium text-[#617589] dark:text-gray-400">ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[#617589] dark:text-gray-400">Cliente</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[#617589] dark:text-gray-400">Monto</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[#617589] dark:text-gray-400">Vencimiento</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[#617589] dark:text-gray-400">Estado</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[#617589] dark:text-gray-400">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: 'INV-2024-001', client: 'Corporación Minera SA', amount: 10000, days: 90, status: 'En Marketplace', color: 'green' },
                    { id: 'INV-2024-002', client: 'Industrias del Norte', amount: 5000, days: 60, status: 'Financiada', color: 'blue' },
                    { id: 'INV-2024-003', client: 'Banco Nacional', amount: 15000, days: 120, status: 'Pendiente', color: 'gray' },
                  ].map((invoice) => (
                    <tr key={invoice.id} className="border-b border-[#dbe0e6] dark:border-[#2d3748]">
                      <td className="py-4 px-4 text-sm font-medium text-[#111418] dark:text-white">{invoice.id}</td>
                      <td className="py-4 px-4 text-sm text-[#617589] dark:text-gray-400">{invoice.client}</td>
                      <td className="py-4 px-4 text-sm font-medium text-[#111418] dark:text-white">{formatCurrency(invoice.amount)}</td>
                      <td className="py-4 px-4 text-sm text-[#617589] dark:text-gray-400">{invoice.days} días</td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                          invoice.color === 'green' ? 'bg-green-50 dark:bg-green-900/20 text-fintech-green' :
                          invoice.color === 'blue' ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400' :
                          'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                        }`}>
                          <span className={`size-1.5 rounded-full ${
                            invoice.color === 'green' ? 'bg-fintech-green' :
                            invoice.color === 'blue' ? 'bg-blue-600' :
                            'bg-gray-400'
                          }`}></span>
                          {invoice.status}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <Link to="/vendedor/mis-facturas" className="text-primary hover:underline text-sm font-medium">
                          Ver detalles
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-[#111418] dark:text-white">Tus Facturas Recientes</h3>
              <Link to="/vendedor/mis-facturas" className="text-sm text-primary hover:underline font-medium">
                Ver todas
              </Link>
            </div>
            <div className="text-center py-8">
              <span className="material-symbols-outlined text-[48px] text-[#617589] dark:text-gray-400 mb-2">receipt_long</span>
              <p className="text-[#617589] dark:text-gray-400 font-medium">No hay facturas aún</p>
              <p className="text-xs text-[#617589] dark:text-gray-400 mt-1">Tokeniza tu primera factura para comenzar</p>
              <Link
                to="/vendedor/tokenizar-factura"
                className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">upload</span>
                Tokenizar Factura
              </Link>
            </div>
          </div>
        )}

        {/* Info Banner */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[28px]">info</span>
            <div>
              <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">¿Cómo funciona?</h4>
              <p className="text-sm text-blue-800 dark:text-blue-300 mb-3">
                Tokeniza tus facturas en 3 simples pasos: sube tu factura, establece el descuento, y recibe liquidez inmediata cuando los inversores compren tus tokens.
              </p>
              <Link to="/vendedor/ayuda" className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium">
                Más información →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

