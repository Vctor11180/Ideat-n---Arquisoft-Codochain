import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { formatCurrency } from '../../utils/format';
import { useProfile } from '../../context/ProfileContext';

export default function CompradorDashboard() {
  const { profile } = useProfile();
  const stats = {
    totalInvertido: 25000,
    rendimientoActual: 1250,
    inversionesActivas: 12,
    promedioROI: 5.8,
  };

  if (profile !== 'comprador') return null;

  return (
    <Layout profile="comprador" currentPage="/comprador">
      <Header
        title="Dashboard Inversor"
        subtitle="Invierte en facturas tokenizadas y genera rendimientos"
      />
      <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-[28px]">account_balance_wallet</span>
              </div>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Total Invertido</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">{formatCurrency(stats.totalInvertido)}</p>
            <p className="text-xs text-fintech-green mt-2">↑ +18% este mes</p>
          </div>

          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-fintech-green text-[28px]">trending_up</span>
              </div>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Rendimiento Actual</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">{formatCurrency(stats.rendimientoActual)}</p>
            <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">5% ganancia</p>
          </div>

          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[28px]">pie_chart</span>
              </div>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Inversiones Activas</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">{stats.inversionesActivas}</p>
            <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">Diversificadas</p>
          </div>

          <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-orange-600 dark:text-orange-400 text-[28px]">percent</span>
              </div>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">ROI Promedio</p>
            <p className="text-2xl font-bold text-[#111418] dark:text-white">{stats.promedioROI}%</p>
            <p className="text-xs text-fintech-green mt-2">Superior al mercado</p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-xl p-6 lg:p-8 text-white">
          <div className="flex items-center justify-between flex-col lg:flex-row gap-4">
            <div>
              <h3 className="text-xl lg:text-2xl font-bold mb-2">Explora nuevas oportunidades</h3>
              <p className="text-blue-100 mb-4">Inversiones desde $1 USD con rendimientos del 4-15% anual</p>
              <Link
                to="/comprador/marketplace"
                className="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                <span className="material-symbols-outlined">store</span>
                Ir al Marketplace
              </Link>
            </div>
            <div className="hidden lg:block">
              <div className="size-32 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-[64px]">savings</span>
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Distribution */}
        <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
          <h3 className="text-xl font-bold text-[#111418] dark:text-white mb-6">Distribución de Portafolio</h3>
          <div className="space-y-4">
            {[
              { label: 'Facturas corto plazo (30-60 días)', percentage: 40, color: 'fintech-green' },
              { label: 'Facturas mediano plazo (60-90 días)', percentage: 35, color: 'primary' },
              { label: 'Facturas largo plazo (90-120 días)', percentage: 25, color: 'purple-600' },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-[#617589] dark:text-gray-400">{item.label}</span>
                  <span className="text-sm font-bold text-[#111418] dark:text-white">{item.percentage}%</span>
                </div>
                <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-${item.color} rounded-full transition-all`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Investments */}
        <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-[#111418] dark:text-white">Tus Inversiones Recientes</h3>
            <Link to="/comprador/mis-inversiones" className="text-sm text-primary hover:underline font-medium">
              Ver todas
            </Link>
          </div>
          
          <div className="space-y-4">
            {[
              { company: 'TechStart SRL', id: 'INV-001', amount: 2000, roi: 4, days: 45, rating: 'A', progress: 60 },
              { company: 'Comercial Andina', id: 'INV-002', amount: 1500, roi: 5, days: 30, rating: 'A+', progress: 100 },
              { company: 'InnovaBolivia', id: 'INV-003', amount: 3500, roi: 6, days: 90, rating: 'B+', progress: 80 },
            ].map((inv) => (
              <div key={inv.id} className="border border-[#dbe0e6] dark:border-[#2d3748] rounded-lg p-4 hover:border-primary dark:hover:border-primary transition-colors">
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-[20px]">receipt</span>
                    </div>
                    <div>
                      <p className="font-medium text-[#111418] dark:text-white">{inv.company}</p>
                      <p className="text-xs text-[#617589] dark:text-gray-400">{inv.id} • Vence en {inv.days} días</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#111418] dark:text-white">{formatCurrency(inv.amount)}</p>
                    <p className="text-xs text-fintech-green">+{inv.roi}% ROI</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    inv.rating.startsWith('A') ? 'bg-green-50 dark:bg-green-900/20 text-fintech-green' :
                    'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400'
                  }`}>
                    Rating {inv.rating}
                  </span>
                  <span className="text-xs text-[#617589] dark:text-gray-400">{inv.progress}% financiado</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[28px]">lightbulb</span>
            <div>
              <h4 className="font-bold text-blue-900 dark:text-blue-200 mb-2">Diversifica tu portafolio</h4>
              <p className="text-sm text-blue-800 dark:text-blue-300 mb-3">
                Invierte en múltiples facturas para reducir el riesgo. Nuestro sistema te permite invertir desde $1 USD en cada oportunidad.
              </p>
              <Link to="/comprador/marketplace" className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium">
                Explorar oportunidades →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

