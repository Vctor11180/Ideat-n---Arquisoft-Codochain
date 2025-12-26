import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../../context/ProfileContext';
import { Storage } from '../../utils/storage';
import { connectFreighter, isFreighterInstalled } from '../../services/freighter';
import { detectWallets, WALLET_INFO } from '../../services/walletDetector';

export default function Login() {
  const navigate = useNavigate();
  const { setProfile, setWalletAddress } = useProfile();
  const [showGuestModal, setShowGuestModal] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [walletAvailable, setWalletAvailable] = useState(false);
  const [checkingWallet, setCheckingWallet] = useState(true);
  const [showManualInput, setShowManualInput] = useState(false);
  const [manualPublicKey, setManualPublicKey] = useState('');

  // Verificar si hay wallet disponible al cargar
  useEffect(() => {
    const checkWallet = async () => {
      try {
        // Esperar un poco más para que Freighter cargue completamente
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const installed = await isFreighterInstalled();
        console.log('Freighter detectado:', installed);
        console.log('window.freighterApi:', typeof (window as any).freighterApi);
        setWalletAvailable(installed);
      } catch (error) {
        console.error('Error verificando wallet:', error);
        setWalletAvailable(false);
      } finally {
        setCheckingWallet(false);
      }
    };
    
    // Verificar inmediatamente
    checkWallet();
    
    // Verificar periódicamente por si el usuario instala la extensión
    const interval = setInterval(checkWallet, 3000);
    return () => clearInterval(interval);
  }, []);

  const connectWallet = async () => {
    if (isConnecting) return;
    
    try {
      setIsConnecting(true);
      
      // Intentar múltiples métodos para obtener la clave pública
      let publicKey: string | null = null;
      
      // Método 1: Freighter API estándar
      try {
        const installed = await isFreighterInstalled();
        if (installed) {
          publicKey = await connectFreighter();
        }
      } catch (e) {
        console.log('Método 1 falló:', e);
      }
      
      // Método 2: Intentar comunicación directa con chrome.runtime
      if (!publicKey) {
        try {
          if (typeof chrome !== 'undefined' && chrome.runtime) {
            publicKey = await new Promise<string | null>((resolve) => {
              chrome.runtime.sendMessage(
                'bcacfldlkkdogcmkkibnjlaofblbjlfd', // ID de Freighter
                { type: 'getPublicKey' },
                (response) => {
                  if (chrome.runtime.lastError) {
                    resolve(null);
                  } else if (response && response.publicKey) {
                    resolve(response.publicKey);
                  } else {
                    resolve(null);
                  }
                }
              );
            });
          }
        } catch (e) {
          console.log('Método 2 falló:', e);
        }
      }
      
      // Método 3: Si nada funciona, mostrar opción de entrada manual
      if (!publicKey) {
        setShowManualInput(true);
        setIsConnecting(false);
        return;
      }
      
      setWalletAddress(publicKey);
      Storage.setGuestMode(false);
      navigate('/shared/seleccion-perfil');
    } catch (error: any) {
      console.error('Error conectando wallet:', error);
      // Si falla todo, mostrar opción manual
      setShowManualInput(true);
    } finally {
      setIsConnecting(false);
    }
  };

  const connectWithManualKey = () => {
    if (!manualPublicKey.trim()) {
      alert('Por favor, ingresa una clave pública válida');
      return;
    }
    
    const trimmedKey = manualPublicKey.trim();
    
    // Validar formato básico de clave pública Stellar
    // Debe empezar con G y tener exactamente 56 caracteres
    // Usa base32: A-Z y 2-7 (excluye 0, 1, 8, 9, I, L, O, U para evitar confusión)
    // PERO algunas claves válidas pueden tener O y U, así que validamos más flexible
    if (trimmedKey.length !== 56) {
      alert('La clave pública debe tener exactamente 56 caracteres.');
      return;
    }
    
    if (!trimmedKey.startsWith('G')) {
      alert('La clave pública debe empezar con "G".');
      return;
    }
    
    // Validar que solo tenga caracteres alfanuméricos válidos (A-Z, 2-7)
    // Permitimos O y U ya que algunas claves válidas los tienen
    const validCharsPattern = /^G[A-Z2-7]{55}$/;
    if (!validCharsPattern.test(trimmedKey)) {
      // Verificar si tiene caracteres inválidos
      const invalidChars = trimmedKey.match(/[^A-Z2-7]/g);
      if (invalidChars) {
        alert(`La clave pública contiene caracteres inválidos: ${invalidChars.join(', ')}.\nSolo se permiten letras A-Z y números 2-7.`);
        return;
      }
      alert('La clave pública no tiene el formato correcto.');
      return;
    }
    
    // Conectar con la wallet (no necesita fondos para explorar la plataforma)
    setWalletAddress(trimmedKey);
    Storage.setGuestMode(false);
    navigate('/shared/seleccion-perfil');
  };

  const enterAsGuest = () => {
    Storage.setGuestMode(true);
    Storage.setWalletAddress('GUEST_MODE');
    navigate('/shared/seleccion-perfil');
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-[#111418] dark:text-white antialiased transition-colors duration-200">
      <div className="flex min-h-screen w-full overflow-hidden">
        {/* Left Panel */}
        <div className="hidden lg:flex relative w-1/2 bg-primary flex-col justify-between p-12 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="h-full w-full bg-gradient-to-t from-primary/90 to-primary/40 mix-blend-multiply"></div>
          </div>
          
          <div className="relative z-10 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-white/20 backdrop-blur-sm text-white">
              <span className="material-symbols-outlined text-[24px]">account_balance</span>
            </div>
            <h2 className="text-white text-2xl font-bold tracking-tight">CodoChain</h2>
          </div>
          
          <div className="relative z-10 max-w-lg">
            <h1 className="text-white text-4xl font-bold leading-tight mb-6">
              Codo a codo, liquidez global
            </h1>
            <p className="text-white/90 text-lg font-medium leading-relaxed mb-8">
              Marketplace de factoring tokenizado sobre Stellar. Tokeniza tus facturas por cobrar y accede a liquidez inmediata.
            </p>
            <div className="flex gap-4">
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md border border-white/20">
                <span className="material-symbols-outlined text-fintech-green text-[20px]">verified_user</span>
                <span className="text-white text-sm font-medium">Seguridad Blockchain</span>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-md border border-white/20">
                <span className="material-symbols-outlined text-fintech-green text-[20px]">bolt</span>
                <span className="text-white text-sm font-medium">Liquidez Inmediata</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-full lg:w-1/2 flex flex-col relative bg-surface-light dark:bg-background-dark overflow-y-auto">
          <div className="lg:hidden flex items-center gap-2 p-6 pb-0">
            <div className="size-8 flex items-center justify-center rounded bg-primary text-white">
              <span className="material-symbols-outlined text-[20px]">account_balance</span>
            </div>
            <span className="text-[#111418] dark:text-white font-bold text-xl">CodoChain</span>
          </div>

          <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 md:px-20 lg:px-24 py-12">
            <div className="max-w-[480px] w-full mx-auto">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-[#111418] dark:text-white mb-2">
                  Conecta tu Wallet
                </h2>
                <p className="text-[#617589] dark:text-gray-400">
                  Conecta tu wallet Stellar para acceder a CodoChain.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  connectWallet();
                }}
                className="space-y-5"
              >
                <button
                  type="submit"
                  disabled={isConnecting || checkingWallet}
                  className="w-full h-12 flex items-center justify-center gap-3 bg-primary hover:bg-primary-dark text-white rounded-lg font-bold text-sm tracking-wide shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="material-symbols-outlined text-[20px]">account_balance_wallet</span>
                  {checkingWallet ? 'Verificando wallet...' : isConnecting ? 'Conectando...' : 'Conectar Wallet Stellar'}
                </button>
                
                {!checkingWallet && (
                  <button
                    type="button"
                    onClick={() => setShowManualInput(true)}
                    className="w-full h-10 flex items-center justify-center gap-2 text-primary hover:text-primary-dark text-sm font-medium transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">key</span>
                    Ingresar clave pública manualmente
                  </button>
                )}
                
                {!checkingWallet && !walletAvailable && (
                  <div className="mt-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
                    <p className="text-sm font-bold text-yellow-800 dark:text-yellow-200 text-center mb-3">
                      ⚠️ Wallet no detectada
                    </p>
                    <div className="text-xs text-yellow-700 dark:text-yellow-300 space-y-2">
                      <p className="font-semibold">Pasos para solucionar:</p>
                      <ol className="list-decimal list-inside space-y-2 ml-2">
                        <li>
                          <strong>Haz clic en el ícono de Freighter</strong> en la barra de extensiones (arriba a la derecha)
                          <br />
                          <span className="text-yellow-600 dark:text-yellow-400">→ Esto activa la API de Freighter</span>
                        </li>
                        <li>
                          Si aparece un mensaje pidiendo permisos, <strong>acepta</strong>
                        </li>
                        <li>
                          <strong>Recarga esta página</strong> con <kbd className="px-1.5 py-0.5 bg-yellow-100 dark:bg-yellow-900 rounded text-xs font-mono">Ctrl+Shift+R</kbd>
                        </li>
                        <li>
                          Si no funciona, ve a <code className="text-xs bg-yellow-100 dark:bg-yellow-900 px-1 rounded">chrome://extensions/</code> y <strong>recarga Freighter</strong>
                        </li>
                      </ol>
                      <div className="mt-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded border border-blue-200 dark:border-blue-800">
                        <p className="font-semibold text-blue-800 dark:text-blue-200 mb-1">💡 Mientras tanto:</p>
                        <p className="text-blue-700 dark:text-blue-300">
                          Puedes usar el <strong>modo invitado</strong> para explorar la plataforma. 
                          La wallet solo es necesaria para operaciones reales.
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          console.log('=== DIAGNOSTICO FREIGHTER ===');
                          console.log('window.freighterApi:', typeof (window as any).freighterApi);
                          console.log('window.freighterApi value:', (window as any).freighterApi);
                          console.log('window.freighter:', typeof (window as any).freighter);
                          console.log('Todas las propiedades de window:');
                          const allKeys = Object.keys(window);
                          const freightKeys = allKeys.filter(k => k.toLowerCase().includes('freight') || k.toLowerCase().includes('stellar'));
                          freightKeys.forEach(k => {
                            console.log(`  ${k}:`, (window as any)[k]);
                          });
                          console.log('Extensiones instaladas (verificar manualmente en chrome://extensions/)');
                          alert('Información de diagnóstico enviada a la consola (F12).\n\nRevisa la consola para ver los detalles.');
                        }}
                        className="flex-1 text-xs px-3 py-2 bg-yellow-100 dark:bg-yellow-900 hover:bg-yellow-200 dark:hover:bg-yellow-800 text-yellow-800 dark:text-yellow-200 rounded transition-colors"
                      >
                        🔍 Diagnóstico (F12)
                      </button>
                      <a
                        href="https://chromewebstore.google.com/detail/freighter/bcacfldlkkdogcmkkibnjlaofblbjlfd"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-xs px-3 py-2 bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800 text-blue-800 dark:text-blue-200 rounded transition-colors text-center"
                      >
                        📥 Reinstalar Freighter
                      </a>
                    </div>
                  </div>
                )}
              </form>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#dbe0e6] dark:border-[#2d3748]"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-surface-light dark:bg-background-dark px-4 text-[#617589] dark:text-gray-500 font-medium">
                    O
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowGuestModal(true)}
                className="w-full h-12 flex items-center justify-center gap-3 bg-white dark:bg-surface-dark border border-[#dbe0e6] dark:border-[#2d3748] hover:bg-gray-50 dark:hover:bg-gray-800 text-[#111418] dark:text-white rounded-lg font-medium text-sm transition-all active:scale-[0.98]"
              >
                <span className="material-symbols-outlined text-[20px]">person</span>
                Entrar como Invitado
              </button>

              <div className="mt-10 flex items-center justify-center gap-6 border-t border-[#dbe0e6] dark:border-[#2d3748] pt-6">
                <div className="flex items-center gap-1.5 text-[#617589] dark:text-gray-500">
                  <span className="material-symbols-outlined text-[16px] text-fintech-green">lock</span>
                  <span className="text-xs font-medium">Encriptado SSL 256-bit</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#617589] dark:text-gray-500">
                  <span className="material-symbols-outlined text-[16px] text-fintech-green">shield</span>
                  <span className="text-xs font-medium">Construido sobre Stellar</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Key Input Modal */}
      {showManualInput && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-[#1a202c] rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#111418] dark:text-white">Conectar Wallet Manualmente</h3>
              <button
                onClick={() => {
                  setShowManualInput(false);
                  setManualPublicKey('');
                }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-4">
              Puedes usar cualquier wallet de Stellar (Freighter, LOBSTR, Albedo, xBull, etc.). 
              Solo ingresa tu clave pública Stellar.
            </p>
            <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
              <p className="text-xs text-blue-800 dark:text-blue-200 mb-2">
                <strong>💡 Wallets compatibles:</strong>
              </p>
              <div className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
                <p>• <strong>Albedo</strong>: https://albedo.link (web, sin extensiones) ⭐ Recomendada</p>
                <p>• <strong>LOBSTR</strong>: https://lobstr.co (móvil/web)</p>
                <p>• <strong>xBull</strong>: https://xbull.app (extensión)</p>
                <p>• <strong>Freighter</strong>: https://freighter.app (extensión)</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#111418] dark:text-white mb-2">
                  Clave Pública Stellar
                </label>
                <input
                  type="text"
                  value={manualPublicKey}
                  onChange={(e) => setManualPublicKey(e.target.value)}
                  placeholder="GABCDEFGHIJKLMNOPQRSTUVWXYZ..."
                  className="w-full h-12 rounded-lg border border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#2d3748] px-4 text-[#111418] dark:text-white font-mono text-sm focus:ring-2 focus:ring-primary"
                />
                <p className="text-xs text-[#617589] dark:text-gray-400 mt-2">
                  💡 <strong>Para obtener tu clave pública:</strong><br />
                  • <strong>Albedo</strong>: Ve a https://albedo.link y copia tu dirección<br />
                  • <strong>LOBSTR</strong>: Abre la app y copia tu dirección<br />
                  • <strong>Freighter/xBull</strong>: Haz clic en el ícono de la extensión y copia<br />
                  • La dirección debe empezar con "G" y tener 56 caracteres
                </p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={connectWithManualKey}
                  className="flex-1 h-12 bg-primary hover:bg-primary-dark text-white rounded-lg font-bold transition-colors"
                >
                  Conectar
                </button>
                <button
                  onClick={() => {
                    setShowManualInput(false);
                    setManualPublicKey('');
                  }}
                  className="h-12 px-6 bg-white dark:bg-[#2d3748] border border-[#dbe0e6] dark:border-[#2d3748] hover:bg-gray-50 dark:hover:bg-gray-800 text-[#111418] dark:text-white rounded-lg font-medium transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Guest Modal */}
      {showGuestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-surface-dark rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-[#111418] dark:text-white">Modo Invitado</h3>
              <button
                onClick={() => setShowGuestModal(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-6">
              Podrás explorar la plataforma con datos de ejemplo. Para operar con tu wallet, conéctala más adelante.
            </p>
            <div className="flex gap-3">
              <button
                onClick={enterAsGuest}
                className="flex-1 h-12 bg-primary hover:bg-primary-dark text-white rounded-lg font-bold transition-colors"
              >
                Explorar Plataforma
              </button>
              <button
                onClick={() => {
                  setShowGuestModal(false);
                  connectWallet();
                }}
                className="flex-1 h-12 bg-white dark:bg-surface-dark border border-[#dbe0e6] dark:border-[#2d3748] hover:bg-gray-50 dark:hover:bg-gray-800 text-[#111418] dark:text-white rounded-lg font-medium transition-colors"
              >
                Conectar Wallet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

