import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { formatCurrency, calculateROI } from '../../utils/format';
import { MOCK_INVOICES } from '../../utils/constants';
import type { Invoice } from '../../types';
import { useProfile } from '../../context/ProfileContext';

export default function Marketplace() {
  const { profile } = useProfile();
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [investAmount, setInvestAmount] = useState(100);

  if (profile !== 'comprador') return null;

  const getRatingColor = (rating: string) => {
    if (rating.startsWith('A')) return 'bg-green-50 dark:bg-green-900/20 text-fintech-green';
    if (rating.startsWith('B')) return 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600';
    return 'bg-gray-100 dark:bg-gray-800 text-gray-600';
  };

  const handleInvest = (invoice: Invoice) => {
    console.log('Invirtiendo', investAmount, 'en', invoice.id);
    alert(`Inversión de ${formatCurrency(investAmount)} registrada en ${invoice.id}`);
    setSelectedInvoice(null);
  };

  return (
    <Layout profile="comprador" currentPage="/comprador/marketplace">
      <Header
        title="Marketplace de Facturas"
        subtitle="Explora oportunidades de inversión verificadas"
      />
      <div className="p-4 lg:p-6">
        <div className="mb-6 flex flex-wrap gap-3">
          <button className="px-4 py-2 rounded-lg bg-primary text-white font-medium text-sm">Todas</button>
          <button className="px-4 py-2 rounded-lg bg-white dark:bg-[#1a202c] border border-[#dbe0e6] dark:border-[#2d3748] hover:bg-gray-50 dark:hover:bg-gray-800 text-[#617589] dark:text-gray-400 font-medium text-sm transition-colors">
            Rating A+
          </button>
          <button className="px-4 py-2 rounded-lg bg-white dark:bg-[#1a202c] border border-[#dbe0e6] dark:border-[#2d3748] hover:bg-gray-50 dark:hover:bg-gray-800 text-[#617589] dark:text-gray-400 font-medium text-sm transition-colors">
            Corto Plazo
          </button>
          <button className="px-4 py-2 rounded-lg bg-white dark:bg-[#1a202c] border border-[#dbe0e6] dark:border-[#2d3748] hover:bg-gray-50 dark:hover:bg-gray-800 text-[#617589] dark:text-gray-400 font-medium text-sm transition-colors">
            Alto ROI
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {MOCK_INVOICES.map((inv) => (
            <div
              key={inv.id}
              className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6 hover:border-primary dark:hover:border-primary transition-all hover:shadow-lg cursor-pointer"
              onClick={() => setSelectedInvoice(inv)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-[24px]">receipt_long</span>
                  </div>
                  <div>
                    <p className="font-bold text-[#111418] dark:text-white">{inv.company}</p>
                    <p className="text-xs text-[#617589] dark:text-gray-400">{inv.id}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full ${getRatingColor(inv.rating)} text-xs font-bold`}>
                  {inv.rating}
                </span>
              </div>
              
              <p className="text-sm text-[#617589] dark:text-gray-400 mb-4 line-clamp-2">{inv.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-[#dbe0e6] dark:border-[#2d3748]">
                <div>
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Valor Nominal</p>
                  <p className="text-lg font-bold text-[#111418] dark:text-white">{formatCurrency(inv.amount)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Precio de Compra</p>
                  <p className="text-lg font-bold text-fintech-green">{formatCurrency(inv.priceToSell)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">ROI Estimado</p>
                  <p className="text-sm font-bold text-primary">{inv.discount}%</p>
                </div>
                <div>
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Vencimiento</p>
                  <p className="text-sm font-medium text-[#111418] dark:text-white">{inv.daysToMaturity} días</p>
                </div>
              </div>
              
              <button className="w-full h-10 bg-primary hover:bg-blue-600 text-white rounded-lg font-bold transition-colors">
                Invertir Ahora
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Investment Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-[#1a202c] rounded-2xl shadow-2xl max-w-2xl w-full mx-4 overflow-hidden">
            <div className="bg-gradient-to-r from-primary to-blue-600 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-14 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-[32px]">receipt_long</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{selectedInvoice.company}</h3>
                    <p className="text-blue-100">{selectedInvoice.id}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="text-white/80 hover:text-white"
                >
                  <span className="material-symbols-outlined text-[28px]">close</span>
                </button>
              </div>
            </div>
            
            <div className="p-4 lg:p-6 max-h-[70vh] overflow-y-auto">
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Valor Nominal</p>
                  <p className="text-xl font-bold text-[#111418] dark:text-white">{formatCurrency(selectedInvoice.amount)}</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Precio de Compra</p>
                  <p className="text-xl font-bold text-fintech-green">{formatCurrency(selectedInvoice.priceToSell)}</p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">ROI Estimado</p>
                  <p className="text-xl font-bold text-primary">{selectedInvoice.discount}%</p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
                  <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Vencimiento</p>
                  <p className="text-xl font-bold text-purple-600 dark:text-purple-400">{selectedInvoice.daysToMaturity} días</p>
                </div>
              </div>
              
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6 mb-6">
                <label className="block text-sm font-bold text-[#111418] dark:text-white mb-3">Monto a Invertir (USD)</label>
                <input
                  type="number"
                  min="1"
                  max={selectedInvoice.priceToSell}
                  value={investAmount}
                  onChange={(e) => setInvestAmount(parseFloat(e.target.value) || 0)}
                  className="w-full h-12 rounded-lg border border-blue-300 dark:border-blue-700 bg-white dark:bg-[#2d3748] px-4 text-[#111418] dark:text-white font-bold text-lg mb-3"
                />
                <div className="space-y-2 pt-3 border-t border-blue-200 dark:border-blue-800">
                  <div className="flex justify-between">
                    <span className="text-sm text-blue-800 dark:text-blue-200">Recibirás al vencimiento:</span>
                    <span className="text-sm font-bold text-blue-900 dark:text-blue-100">
                      {formatCurrency(selectedInvoice.amount * (investAmount / selectedInvoice.priceToSell))}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-blue-800 dark:text-blue-200">Ganancia estimada:</span>
                    <span className="text-sm font-bold text-fintech-green">
                      {formatCurrency(selectedInvoice.amount * (investAmount / selectedInvoice.priceToSell) - investAmount)}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button
                  onClick={() => handleInvest(selectedInvoice)}
                  className="flex-1 h-12 bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-bold transition-all"
                >
                  Confirmar Inversión
                </button>
                <button
                  onClick={() => setSelectedInvoice(null)}
                  className="h-12 px-6 bg-white dark:bg-[#2d3748] border border-[#dbe0e6] dark:border-[#2d3748] hover:bg-gray-50 dark:hover:bg-gray-800 text-[#111418] dark:text-white rounded-lg font-medium transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}

