import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { useProfile } from '../../context/ProfileContext';

export default function VendedorAyuda() {
  const { profile } = useProfile();
  if (profile !== 'vendedor') return null;

  return (
    <Layout profile="vendedor" currentPage="/vendedor/ayuda">
      <Header title="Centro de Ayuda" subtitle="Guía para vendedores (PyMEs)" showBackButton backPath="/vendedor" />
      <div className="p-4 lg:p-6 max-w-4xl mx-auto space-y-4 lg:space-y-6">
        <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
          <h2 className="text-xl font-bold text-[#111418] dark:text-white mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[28px]">info</span>
            ¿Cómo funciona CodoChain para Vendedores?
          </h2>
          <div className="space-y-4">
            {[
              { step: 1, title: 'Sube tu Factura', desc: 'Ve a "Tokenizar Factura" y sube el PDF o imagen de tu factura por cobrar. Completa los detalles: monto, cliente, fecha de vencimiento.' },
              { step: 2, title: 'Establece el Descuento', desc: 'Define la tasa de descuento (3-15%). Mayor descuento = más atractivo para inversores = financiamiento más rápido. Verás la proyección de lo que recibirás.' },
              { step: 3, title: 'Recibe Liquidez Inmediata', desc: 'Cuando los inversores compren tus tokens, recibirás el dinero (menos comisiones) directamente en tu wallet Stellar. Sin esperar 60-90 días.' },
            ].map((item) => (
              <div key={item.step} className="flex gap-4">
                <div className="flex-shrink-0 size-10 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
                  <span className="text-purple-600 dark:text-purple-400 font-bold">{item.step}</span>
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

