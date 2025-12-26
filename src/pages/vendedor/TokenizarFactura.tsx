import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { formatCurrency, generateId } from '../../utils/format';
import { useProfile } from '../../context/ProfileContext';

export default function TokenizarFactura() {
  const { profile } = useProfile();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    invoiceNumber: '',
    clientName: '',
    amount: '',
    dueDate: '',
    discount: 5,
    description: '',
  });
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);

  if (profile !== 'vendedor') return null;

  const calculateProjection = () => {
    const amount = parseFloat(formData.amount) || 0;
    const discount = formData.discount;
    if (amount > 0) {
      const youReceive = amount * (1 - discount / 100);
      const platformFee = amount * 0.01;
      const legalFee = amount * 0.01;
      return {
        youReceive: youReceive - platformFee - legalFee,
        investorProfit: amount - youReceive,
        investorROI: ((amount - youReceive) / youReceive) * 100,
        platformFee,
        legalFee,
      };
    }
    return null;
  };

  const projection = calculateProjection();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedFile) {
      alert('Por favor, sube tu factura antes de continuar');
      return;
    }
    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <Layout profile="vendedor" currentPage="/vendedor/tokenizar-factura">
        <Header title="Tokenizar Factura" />
        <div className="p-4 lg:p-6 flex items-center justify-center min-h-[60vh]">
          <div className="bg-white dark:bg-[#1a202c] rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="bg-gradient-to-r from-fintech-green to-green-600 p-6 text-center">
              <div className="size-16 mx-auto mb-4 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-white text-[48px]">check_circle</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">¡Factura Tokenizada!</h3>
              <p className="text-white/90">Tu factura está ahora disponible en el marketplace</p>
            </div>
            <div className="p-6">
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#617589] dark:text-gray-400">ID de Transacción</span>
                  <span className="text-sm font-mono font-medium text-[#111418] dark:text-white">{generateId()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#617589] dark:text-gray-400">Monto</span>
                  <span className="text-sm font-medium text-[#111418] dark:text-white">{formatCurrency(parseFloat(formData.amount))}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#617589] dark:text-gray-400">Recibirás</span>
                  <span className="text-sm font-bold text-fintech-green">
                    {projection ? formatCurrency(projection.youReceive) : '$0.00'}
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate('/vendedor')}
                  className="flex-1 h-12 bg-primary hover:bg-blue-600 text-white rounded-lg font-bold transition-colors"
                >
                  Ir al Dashboard
                </button>
                <button
                  onClick={() => {
                    setShowSuccess(false);
                    setFormData({
                      invoiceNumber: '',
                      clientName: '',
                      amount: '',
                      dueDate: '',
                      discount: 5,
                      description: '',
                    });
                    setUploadedFile(null);
                  }}
                  className="flex-1 h-12 bg-white dark:bg-[#2d3748] border border-[#dbe0e6] dark:border-[#2d3748] hover:bg-gray-50 dark:hover:bg-gray-800 text-[#111418] dark:text-white rounded-lg font-medium transition-colors"
                >
                  Tokenizar Otra
                </button>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout profile="vendedor" currentPage="/vendedor/tokenizar-factura">
      <Header title="Tokenizar Factura" subtitle="Convierte tu factura en liquidez inmediata" showBackButton backPath="/vendedor" />
      <div className="p-4 lg:p-6">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Upload Section */}
            <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
              <h3 className="text-lg font-bold text-[#111418] dark:text-white mb-4">1. Sube tu Factura</h3>
              {!uploadedFile ? (
                <label className="block border-2 border-dashed border-[#dbe0e6] dark:border-[#2d3748] rounded-xl p-12 text-center hover:border-primary dark:hover:border-primary transition-colors cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    onChange={(e) => e.target.files?.[0] && setUploadedFile(e.target.files[0])}
                    className="hidden"
                    required
                  />
                  <span className="material-symbols-outlined text-[#617589] dark:text-gray-400 text-[48px] mb-4 block">upload_file</span>
                  <p className="text-[#111418] dark:text-white font-medium mb-2">Arrastra tu factura aquí o haz clic para seleccionar</p>
                  <p className="text-sm text-[#617589] dark:text-gray-400">PDF, JPG, PNG (Máx. 10MB)</p>
                </label>
              ) : (
                <div className="border-2 border-fintech-green rounded-xl p-6 bg-green-50 dark:bg-green-900/20">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="size-12 rounded-lg bg-fintech-green flex items-center justify-center">
                        <span className="material-symbols-outlined text-white text-[28px]">description</span>
                      </div>
                      <div>
                        <p className="font-medium text-[#111418] dark:text-white">{uploadedFile.name}</p>
                        <p className="text-sm text-[#617589] dark:text-gray-400">{(uploadedFile.size / 1024).toFixed(2)} KB</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setUploadedFile(null)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Invoice Details */}
            <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
              <h3 className="text-lg font-bold text-[#111418] dark:text-white mb-4">2. Detalles de la Factura</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#111418] dark:text-white mb-2">Número de Factura</label>
                  <input
                    type="text"
                    required
                    value={formData.invoiceNumber}
                    onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
                    className="w-full h-12 rounded-lg border border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] px-4 text-[#111418] dark:text-white focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111418] dark:text-white mb-2">Nombre del Cliente</label>
                  <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full h-12 rounded-lg border border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] px-4 text-[#111418] dark:text-white focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111418] dark:text-white mb-2">Monto Total (USD)</label>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    required
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="w-full h-12 rounded-lg border border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] px-4 text-[#111418] dark:text-white focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#111418] dark:text-white mb-2">Fecha de Vencimiento</label>
                  <input
                    type="date"
                    required
                    value={formData.dueDate}
                    onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                    className="w-full h-12 rounded-lg border border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] px-4 text-[#111418] dark:text-white focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#111418] dark:text-white mb-2">Descripción del Servicio/Producto</label>
                  <textarea
                    rows={3}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full rounded-lg border border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] px-4 py-3 text-[#111418] dark:text-white focus:ring-2 focus:ring-primary"
                  />
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
              <h3 className="text-lg font-bold text-[#111418] dark:text-white mb-4">3. Establece tu Descuento</h3>
              <div className="mb-6">
                <label className="block text-sm font-medium text-[#111418] dark:text-white mb-2">
                  Tasa de Descuento ({formData.discount}%)
                </label>
                <input
                  type="range"
                  min="3"
                  max="15"
                  step="0.5"
                  value={formData.discount}
                  onChange={(e) => setFormData({ ...formData, discount: parseFloat(e.target.value) })}
                  className="w-full"
                />
                <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">
                  Mayor descuento = más atractivo para inversores = financiamiento más rápido
                </p>
              </div>

              {projection && (
                <div className="space-y-4 pt-4 border-t border-[#dbe0e6] dark:border-[#2d3748]">
                  <h4 className="font-bold text-[#111418] dark:text-white mb-3">Proyección de la Operación</h4>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                      <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Tú recibirás (neto)</p>
                      <p className="text-2xl font-bold text-fintech-green">{formatCurrency(projection.youReceive)}</p>
                    </div>
                    <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                      <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Ganancia del inversor</p>
                      <p className="text-2xl font-bold text-primary">{formatCurrency(projection.investorProfit)}</p>
                      <p className="text-xs text-[#617589] dark:text-gray-400">ROI: {projection.investorROI.toFixed(2)}%</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                      <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Comisión Plataforma</p>
                      <p className="text-lg font-bold text-[#111418] dark:text-white">{formatCurrency(projection.platformFee)}</p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                      <p className="text-sm text-[#617589] dark:text-gray-400 mb-1">Comisión Legal/Anchor</p>
                      <p className="text-lg font-bold text-[#111418] dark:text-white">{formatCurrency(projection.legalFee)}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Terms */}
            <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
              <div className="flex items-start gap-3">
                <input type="checkbox" id="terms" required className="mt-1" />
                <label htmlFor="terms" className="text-sm text-[#617589] dark:text-gray-400">
                  Acepto que esta factura es legítima y que autorizo la <strong>cesión de derechos de cobro</strong> a través de CodoChain.
                </label>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full h-14 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-xl font-bold text-lg transition-all shadow-lg shadow-purple-500/20"
            >
              <span className="flex items-center justify-center gap-3">
                <span className="material-symbols-outlined text-[24px]">token</span>
                Tokenizar Factura
              </span>
            </button>
          </form>
        </div>
      </div>
    </Layout>
  );
}

