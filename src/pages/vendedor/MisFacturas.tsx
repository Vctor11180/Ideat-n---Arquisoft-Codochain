import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { formatCurrency, formatDate } from '../../utils/format';
import { useProfile } from '../../context/ProfileContext';

const myInvoices = [
  {
    id: 'INV-2024-001',
    client: 'Corporación Minera SA',
    amount: 10000,
    discount: 4,
    priceToSell: 9600,
    dueDate: '2025-03-24',
    daysRemaining: 90,
    status: 'en_marketplace',
    financed: 60,
    description: 'Factura por servicios de desarrollo de software',
    createdAt: '2024-12-15'
  },
  {
    id: 'INV-2024-002',
    client: 'Industrias del Norte',
    amount: 5000,
    discount: 5,
    priceToSell: 4750,
    dueDate: '2025-02-22',
    daysRemaining: 60,
    status: 'financiada',
    financed: 100,
    description: 'Venta de equipamiento industrial',
    createdAt: '2024-12-10'
  },
  {
    id: 'INV-2024-003',
    client: 'Banco Nacional',
    amount: 15000,
    discount: 6,
    priceToSell: 14100,
    dueDate: '2025-04-23',
    daysRemaining: 120,
    status: 'pendiente',
    financed: 0,
    description: 'Consultoría empresarial Q4 2024',
    createdAt: '2024-12-20'
  },
];

export default function MisFacturas() {
  const { profile } = useProfile();
  const [filter, setFilter] = useState('todas');

  if (profile !== 'vendedor') return null;

  const filtered = filter === 'todas' 
    ? myInvoices 
    : myInvoices.filter(inv => inv.status === filter);

  const getStatusBadge = (status: string) => {
    const badges: Record<string, { bg: string; text: string; dot: string }> = {
      'en_marketplace': { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400', dot: 'bg-blue-600' },
      'financiada': { bg: 'bg-green-50 dark:bg-green-900/20', text: 'text-fintech-green', dot: 'bg-fintech-green' },
      'pendiente': { bg: 'bg-yellow-50 dark:bg-yellow-900/20', text: 'text-yellow-600 dark:text-yellow-400', dot: 'bg-yellow-600' },
      'pagada': { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-600 dark:text-gray-400', dot: 'bg-gray-400' },
    };
    return badges[status] || badges['pendiente'];
  };

  return (
    <Layout profile="vendedor" currentPage="/vendedor/mis-facturas">
      <Header
        title="Mis Facturas"
        subtitle="Gestiona todas tus facturas tokenizadas"
      />
      <div className="p-4 lg:p-6">
        <div className="mb-6 flex flex-wrap gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white dark:bg-[#1a202c] border border-[#dbe0e6] dark:border-[#2d3748] text-[#111418] dark:text-white font-medium text-sm"
          >
            <option value="todas">Todas las Facturas</option>
            <option value="en_marketplace">En Marketplace</option>
            <option value="financiada">Financiadas</option>
            <option value="pendiente">Pendientes</option>
            <option value="pagada">Pagadas</option>
          </select>
          <Link
            to="/vendedor/tokenizar-factura"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-lg font-bold transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">add</span>
            Nueva Factura
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filtered.map((inv) => {
            const badge = getStatusBadge(inv.status);
            return (
              <div key={inv.id} className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6 hover:border-primary dark:hover:border-primary transition-all">
                <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-[24px]">receipt_long</span>
                      </div>
                      <div>
                        <h3 className="font-bold text-[#111418] dark:text-white">{inv.id}</h3>
                        <p className="text-sm text-[#617589] dark:text-gray-400">{inv.client}</p>
                      </div>
                    </div>
                    <p className="text-sm text-[#617589] dark:text-gray-400 mt-2">{inv.description}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${badge.bg} ${badge.text} text-xs font-medium`}>
                    <span className={`size-1.5 rounded-full ${badge.dot}`}></span>
                    {inv.status === 'en_marketplace' ? 'En Marketplace' :
                     inv.status === 'financiada' ? 'Financiada' :
                     inv.status === 'pendiente' ? 'Pendiente' : 'Pagada'}
                  </span>
                </div>

                <div className="grid md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-[#dbe0e6] dark:border-[#2d3748]">
                  <div>
                    <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Valor Nominal</p>
                    <p className="text-lg font-bold text-[#111418] dark:text-white">{formatCurrency(inv.amount)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Precio de Venta</p>
                    <p className="text-lg font-bold text-fintech-green">{formatCurrency(inv.priceToSell)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Descuento</p>
                    <p className="text-lg font-medium text-[#111418] dark:text-white">{inv.discount}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Vencimiento</p>
                    <p className="text-lg font-medium text-[#111418] dark:text-white">{inv.daysRemaining} días</p>
                  </div>
                </div>

                {inv.status === 'en_marketplace' && (
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs text-[#617589] dark:text-gray-400">Progreso de Financiamiento</span>
                      <span className="text-xs font-medium text-[#111418] dark:text-white">{inv.financed}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${inv.financed}%` }}></div>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="text-xs text-[#617589] dark:text-gray-400">
                    <span className="material-symbols-outlined text-[16px] align-middle">calendar_today</span>
                    Creada: {formatDate(inv.createdAt)}
                  </div>
                  <button className="px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors">
                    Ver Detalles
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}

