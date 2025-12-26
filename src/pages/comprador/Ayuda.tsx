import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { useProfile } from '../../context/ProfileContext';

export default function CompradorAyuda() {
  const { profile } = useProfile();
  if (profile !== 'comprador') return null;

  return (
    <Layout profile="comprador" currentPage="/comprador/ayuda">
      <Header title="Centro de Ayuda" subtitle="Guía para inversores" showBackButton backPath="/comprador" />
      <div className="p-4 lg:p-6 max-w-4xl mx-auto space-y-4 lg:space-y-6">
        <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
          <h2 className="text-xl font-bold text-[#111418] dark:text-white mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[28px]">info</span>
            ¿Cómo funciona CodoChain para Inversores?
          </h2>
          <div className="space-y-4">
            {[
              { step: 1, title: 'Explora el Marketplace', desc: 'Navega por facturas tokenizadas disponibles. Filtra por rating, plazo de vencimiento o ROI esperado. Cada factura muestra detalles completos del pagador y el vendedor.' },
              { step: 2, title: 'Invierte desde $1 USD', desc: 'Elige cuánto quieres invertir en cada factura. Puedes diversificar invirtiendo pequeñas cantidades en múltiples facturas para reducir el riesgo.' },
              { step: 3, title: 'Recibe Rendimientos', desc: 'Al vencimiento de la factura, recibes automáticamente el pago completo (capital + ganancia) en tu wallet Stellar. Los rendimientos típicos son del 4-15% anual.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex-shrink-0 size-10 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                  <span className="text-primary font-bold">{item.step}</span>
                </div>
                <div>
                  <h3 className="font-bold text-[#111418] dark:text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-[#617589] dark:text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}

