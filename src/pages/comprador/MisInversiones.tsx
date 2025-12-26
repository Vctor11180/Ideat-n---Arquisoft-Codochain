import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { formatCurrency, formatDate } from '../../utils/format';
import { useProfile } from '../../context/ProfileContext';

const myInvestments = [
  {
    id: 'INV-001',
    invoiceId: 'INV-2024-001',
    company: 'TechStart SRL',
    amount: 2000,
    invested: 1920,
    roi: 4,
    willReceive: 2083.33,
    profit: 163.33,
    dueDate: '2025-03-24',
    daysRemaining: 90,
    status: 'activa',
    progress: 100,
    description: 'Factura por servicios de desarrollo de software',
    investedDate: '2024-12-20'
  },
  {
    id: 'INV-002',
    invoiceId: 'INV-2024-002',
    company: 'Comercial Andina',
    amount: 1500,
    invested: 1425,
    roi: 5,
    willReceive: 1575,
    profit: 150,
    dueDate: '2025-02-22',
    daysRemaining: 60,
    status: 'activa',
    progress: 100,
    description: 'Venta de equipamiento industrial',
    investedDate: '2024-12-18'
  },
];

export default function MisInversiones() {
  const { profile } = useProfile();
  const [filter, setFilter] = useState('todas');

  if (profile !== 'comprador') return null;

  const filtered = filter === 'todas' 
    ? myInvestments 
    : myInvestments.filter(inv => inv.status === filter);

  return (
    <Layout profile="comprador" currentPage="/comprador/mis-inversiones">
      <Header
        title="Mis Inversiones"
        subtitle="Gestiona tu portafolio de inversiones"
      />
      <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Total Invertido</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">
              {formatCurrency(myInvestments.reduce((sum, inv) => sum + inv.invested, 0))}
            </p>
          </div>
          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Ganancia Total</p>
            <p className="text-2xl font-bold text-fintech-green">
              {formatCurrency(myInvestments.filter(inv => inv.status === 'pagada').reduce((sum, inv) => sum + inv.profit, 0))}
            </p>
          </div>
          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Inversiones Activas</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">
              {myInvestments.filter(inv => inv.status === 'activa').length}
            </p>
          </div>
          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">ROI Promedio</p>
            <p className="text-2xl font-bold text-primary">
              {(myInvestments.reduce((sum, inv) => sum + inv.roi, 0) / myInvestments.length).toFixed(2)}%
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white dark:bg-[#1a202c] border border-[#dbe0e6] dark:border-[#2d3748] text-[#111418] dark:text-white font-medium text-sm"
          >
            <option value="todas">Todas las Inversiones</option>
            <option value="activa">Activas</option>
            <option value="pagada">Pagadas</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {filtered.map((inv) => (
            <div key={inv.id} className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6 hover:border-primary dark:hover:border-primary transition-all">
              <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-[24px]">receipt_long</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-[#111418] dark:text-white">{inv.company}</h3>
                      <p className="text-sm text-[#617589] dark:text-gray-400">{inv.invoiceId}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#617589] dark:text-gray-400 mt-2">{inv.description}</p>
                </div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-50 dark:bg-green-900/20 text-fintech-green text-xs font-medium">
                  <span className="size-1.5 rounded-full bg-fintech-green"></span>
                  Activa
                </span>
              </div>

              <div className="grid md:grid-cols-4 gap-4 mb-4 pb-4 border-b border-[#dbe0e6] dark:border-[#2d3748]">
                <div>
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Invertido</p>
                  <p className="text-lg font-bold text-[#111418] dark:text-white">{formatCurrency(inv.invested)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Recibirás</p>
                  <p className="text-lg font-bold text-fintech-green">{formatCurrency(inv.willReceive)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Ganancia</p>
                  <p className="text-lg font-bold text-primary">{formatCurrency(inv.profit)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">ROI</p>
                  <p className="text-lg font-bold text-fintech-green">{inv.roi}%</p>
                </div>
              </div>

              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="text-xs text-[#617589] dark:text-gray-400">
                  <span className="material-symbols-outlined text-[16px] align-middle">calendar_today</span>
                  Invertido: {formatDate(inv.investedDate)}
                </div>
                <button className="px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors">
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

