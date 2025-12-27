import { useState, useEffect } from 'react';
import Layout from '../../components/Layout';
import Header from '../../components/Header';
import { formatCurrency, getShortAddress } from '../../utils/format';
import { useProfile } from '../../context/ProfileContext';
import { Storage } from '../../utils/storage';
import { getWalletBalance } from '../../services/invoiceService';
import { getAccountTransactions, accountExists } from '../../services/stellar';

export default function CompradorBilletera() {
  const { profile, walletAddress } = useProfile();
  // Verificar PRIMERO si está en modo invitado
  const isGuestMode = Storage.isGuestMode();
  const address = isGuestMode ? 'GUEST_MODE' : (walletAddress || Storage.getWalletAddress() || 'GUEST_MODE');
  const shortAddress = getShortAddress(address);
  const [balance, setBalance] = useState({ usdc: 0, xlm: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [accountVerified, setAccountVerified] = useState(false);
  const [realTransactions, setRealTransactions] = useState<any[]>([]);
  const [verifying, setVerifying] = useState(false);

  if (profile !== 'comprador') return null;

  useEffect(() => {
    const loadBalance = async () => {
      // Si está en modo invitado, mostrar datos mock y NO verificar blockchain
      if (isGuestMode || address === 'GUEST_MODE') {
        setBalance({ usdc: 25000.00, xlm: 85.30 });
        setIsLoading(false);
        setAccountVerified(false);
        setRealTransactions([]);
        return;
      }
      
      // Solo verificar blockchain si NO es modo invitado
      if (address && address !== 'GUEST_MODE') {
        try {
          setIsLoading(true);
          const balances = await getWalletBalance(address);
          setBalance(balances);
          
          // Verificar que la cuenta existe en Stellar
          const exists = await accountExists(address);
          setAccountVerified(exists);
          
          if (exists) {
            // Cargar transacciones reales
            try {
              const txs = await getAccountTransactions(address, 5);
              setRealTransactions(txs);
            } catch (e) {
              console.error('Error cargando transacciones:', e);
            }
          }
        } catch (error) {
          console.error('Error cargando balance:', error);
          // Si hay error, mostrar 0 (no datos mock para wallets reales)
          setBalance({ usdc: 0, xlm: 0 });
          setAccountVerified(false);
          setRealTransactions([]);
        } finally {
          setIsLoading(false);
        }
      } else {
        // Modo invitado: mostrar datos mock
        setBalance({ usdc: 25000.00, xlm: 85.30 });
        setIsLoading(false);
        setAccountVerified(false);
        setRealTransactions([]);
      }
    };

    loadBalance();
  }, [address, isGuestMode]);

  const verifyAccountOnBlockchain = async () => {
    if (address === 'GUEST_MODE') return;
    
    setVerifying(true);
    try {
      const exists = await accountExists(address);
      setAccountVerified(exists);
      
      if (exists) {
        const balances = await getWalletBalance(address);
        setBalance(balances);
        
        const txs = await getAccountTransactions(address, 10);
        setRealTransactions(txs);
        
        alert(`✅ Cuenta verificada en Stellar Blockchain\n\nBalance XLM: ${balances.xlm}\nBalance USDC: ${balances.usdc}\n\nTransacciones encontradas: ${txs.length}`);
      } else {
        alert('⚠️ Esta cuenta no existe en la blockchain Stellar.\n\nPuede ser que:\n- La cuenta nunca ha sido creada (necesita al menos 1 XLM)\n- Estás usando testnet y la cuenta está en mainnet (o viceversa)');
      }
    } catch (error: any) {
      console.error('Error verificando cuenta:', error);
      alert('Error verificando cuenta: ' + error.message);
    } finally {
      setVerifying(false);
    }
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(address).then(() => {
      alert('Dirección copiada al portapapeles');
    });
  };

  return (
    <Layout profile="comprador" currentPage="/comprador/billetera">
      <Header
        title="Mi Billetera"
        subtitle="Gestiona tus fondos e inversiones"
      />
      <div className="p-4 lg:p-6 space-y-4 lg:space-y-6">
        <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-[#111418] dark:text-white">Dirección de Wallet</h3>
            {address !== 'GUEST_MODE' && (
              <button
                onClick={verifyAccountOnBlockchain}
                disabled={verifying}
                className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {verifying ? 'Verificando...' : '🔍 Verificar en Blockchain'}
              </button>
            )}
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
              <p className="text-xs text-[#617589] dark:text-gray-400 mb-1">Dirección Stellar</p>
              <p className="font-mono text-sm text-[#111418] dark:text-white break-all">{address === 'GUEST_MODE' ? shortAddress : address}</p>
            </div>
            <button
              onClick={copyAddress}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              <span className="material-symbols-outlined text-[20px] text-[#617589] dark:text-gray-400">content_copy</span>
            </button>
          </div>
          
          {address !== 'GUEST_MODE' && (
            <div className={`p-4 rounded-lg border ${
              accountVerified 
                ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' 
                : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800'
            }`}>
              <div className="flex items-start gap-3">
                <span className={`material-symbols-outlined text-[24px] ${
                  accountVerified ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'
                }`}>
                  {accountVerified ? 'verified' : 'info'}
                </span>
                <div className="flex-1">
                  <p className={`text-sm font-medium mb-1 ${
                    accountVerified ? 'text-green-800 dark:text-green-200' : 'text-yellow-800 dark:text-yellow-200'
                  }`}>
                    {accountVerified ? '✅ Cuenta Verificada en Stellar Blockchain' : '⚠️ No Verificada Aún'}
                  </p>
                  <p className={`text-xs ${
                    accountVerified ? 'text-green-700 dark:text-green-300' : 'text-yellow-700 dark:text-yellow-300'
                  }`}>
                    {accountVerified 
                      ? 'Esta cuenta existe en la blockchain Stellar. Los balances mostrados son reales consultados desde la red.'
                      : 'Haz clic en "Verificar en Blockchain" para confirmar que esta cuenta existe en Stellar y ver tus balances reales.'}
                  </p>
                  {accountVerified && (
                    <div className="mt-2 text-xs text-green-700 dark:text-green-300">
                      <p>• Balance XLM: {balance.xlm.toFixed(7)} (desde blockchain)</p>
                      <p>• Balance USDC: {balance.usdc.toFixed(2)} (desde blockchain)</p>
                      <p>• Transacciones encontradas: {realTransactions.length}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          
          {address !== 'GUEST_MODE' && (
            <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-xs text-blue-800 dark:text-blue-200 mb-2">
                <strong>🔗 Ver en Stellar Explorer:</strong>
              </p>
              <a
                href={`https://stellar.expert/explorer/public/account/${address}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline break-all"
              >
                {address}
              </a>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
          <div className="bg-gradient-to-br from-fintech-green to-green-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]">attach_money</span>
              </div>
              <span className="text-sm opacity-90">USDC</span>
            </div>
            <p className="text-sm opacity-90 mb-1">Balance Disponible</p>
            <p className="text-3xl font-bold">
              {isLoading ? 'Cargando...' : formatCurrency(balance.usdc)}
            </p>
            <p className="text-xs opacity-75 mt-2">Para invertir en facturas</p>
          </div>

          <div className="bg-gradient-to-br from-primary to-blue-600 rounded-xl p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="size-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px]">account_balance</span>
              </div>
              <span className="text-sm opacity-90">XLM</span>
            </div>
            <p className="text-sm opacity-90 mb-1">Balance para Fees</p>
            <p className="text-3xl font-bold">
              {isLoading ? 'Cargando...' : `${balance.xlm.toFixed(2)} XLM`}
            </p>
            <p className="text-xs opacity-75 mt-2">Para pagar comisiones de red</p>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1a202c] rounded-xl border border-[#dbe0e6] dark:border-[#2d3748] p-6">
          <h3 className="text-lg font-bold text-[#111418] dark:text-white mb-4">Transacciones Recientes</h3>
          <div className="space-y-4">
            {address === 'GUEST_MODE' ? (
              // Modo invitado: mostrar datos de ejemplo
              [
                { type: 'inversion', id: 'INV-2024-003', amount: 3500, days: 1, positive: false },
                { type: 'pago', id: 'INV-2024-002', amount: 1575, days: 3, positive: true },
                { type: 'inversion', id: 'INV-2024-001', amount: 2000, days: 5, positive: false },
              ].map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className={`size-10 rounded-lg flex items-center justify-center ${
                      tx.positive ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'
                    }`}>
                      <span className={`material-symbols-outlined text-[20px] ${
                        tx.positive ? 'text-fintech-green' : 'text-red-600 dark:text-red-400'
                      }`}>
                        {tx.positive ? 'arrow_downward' : 'arrow_upward'}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-[#111418] dark:text-white">
                        {tx.type === 'inversion' ? `Inversión en ${tx.id}` : `Pago recibido ${tx.id}`}
                      </p>
                      <p className="text-xs text-[#617589] dark:text-gray-400">Hace {tx.days} día{tx.days > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${tx.positive ? 'text-fintech-green' : 'text-red-500'}`}>
                      {tx.positive ? '+' : '-'}{formatCurrency(tx.amount)}
                    </p>
                    <p className="text-xs text-[#617589] dark:text-gray-400">USDC</p>
                  </div>
                </div>
              ))
            ) : accountVerified && realTransactions.length > 0 ? (
              // Wallet verificada: mostrar transacciones reales de la blockchain
              realTransactions.map((tx: any) => {
                const date = new Date(tx.created_at);
                const daysAgo = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
                const amount = parseFloat(tx.amount || '0');
                const isPositive = amount > 0;
                
                return (
                  <div key={tx.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className={`size-10 rounded-lg flex items-center justify-center ${
                        isPositive ? 'bg-green-100 dark:bg-green-900/20' : 'bg-red-100 dark:bg-red-900/20'
                      }`}>
                        <span className={`material-symbols-outlined text-[20px] ${
                          isPositive ? 'text-fintech-green' : 'text-red-600 dark:text-red-400'
                        }`}>
                          {isPositive ? 'arrow_downward' : 'arrow_upward'}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-[#111418] dark:text-white">
                          {tx.type || 'Transacción'} {tx.id ? `#${tx.id.slice(-8)}` : ''}
                        </p>
                        <p className="text-xs text-[#617589] dark:text-gray-400">
                          {daysAgo === 0 ? 'Hoy' : daysAgo === 1 ? 'Hace 1 día' : `Hace ${daysAgo} días`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${isPositive ? 'text-fintech-green' : 'text-red-500'}`}>
                        {isPositive ? '+' : ''}{formatCurrency(Math.abs(amount))}
                      </p>
                      <p className="text-xs text-[#617589] dark:text-gray-400">{tx.asset_code || 'XLM'}</p>
                    </div>
                  </div>
                );
              })
            ) : accountVerified && realTransactions.length === 0 ? (
              // Wallet verificada pero sin transacciones
              <div className="text-center py-8">
                <span className="material-symbols-outlined text-[48px] text-[#617589] dark:text-gray-400 mb-2">receipt_long</span>
                <p className="text-[#617589] dark:text-gray-400">No hay transacciones aún</p>
                <p className="text-xs text-[#617589] dark:text-gray-400 mt-1">Las transacciones aparecerán aquí cuando realices operaciones</p>
              </div>
            ) : (
              // Wallet no verificada
              <div className="text-center py-8">
                <span className="material-symbols-outlined text-[48px] text-yellow-600 dark:text-yellow-400 mb-2">info</span>
                <p className="text-[#617589] dark:text-gray-400">Verifica tu cuenta para ver transacciones reales</p>
                <p className="text-xs text-[#617589] dark:text-gray-400 mt-1">Haz clic en "Verificar en Blockchain" arriba</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

