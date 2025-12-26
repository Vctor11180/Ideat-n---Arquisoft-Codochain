/**
 * Servicio para interactuar con Freighter Wallet
 * Maneja conexión, firma de transacciones y verificación
 */

declare global {
  interface Window {
    freighterApi?: {
      isConnected: () => Promise<boolean>;
      connect: () => Promise<void>;
      disconnect: () => Promise<void>;
      getPublicKey: () => Promise<string>;
      signTransaction: (xdr: string, network?: string) => Promise<string>;
      setAllowed: (allowed: boolean) => Promise<void>;
    };
    // Algunas versiones de Freighter pueden exponer la API de forma diferente
    freighter?: any;
    stellar?: any;
  }
}

/**
 * Verifica si Freighter Wallet está instalado
 * Espera un momento para que la extensión se cargue completamente
 * Intenta múltiples métodos de detección
 */
export async function isFreighterInstalled(): Promise<boolean> {
  // Método 1: Verificar window.freighterApi directamente
  if (typeof (window as any).freighterApi !== 'undefined') {
    return true;
  }
  
  // Método 2: Verificar si existe en window
  if ((window as any).freighterApi) {
    return true;
  }
  
  // Esperar un poco por si la extensión aún se está cargando
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Verificar nuevamente después de esperar
  if (typeof (window as any).freighterApi !== 'undefined') {
    return true;
  }
  
  // Método 3: Intentar acceder directamente (puede estar en otro lugar)
  try {
    if ((window as any).freighterApi?.isConnected) {
      return true;
    }
  } catch (e) {
    // Ignorar errores
  }
  
  // Método 4: Verificar si hay eventos de Freighter
  // Algunas versiones exponen la API de forma diferente
  
  return false;
}

/**
 * Verifica si Freighter está instalado (versión síncrona para checks rápidos)
 */
export function isFreighterInstalledSync(): boolean {
  return typeof (window as any).freighterApi !== 'undefined' || 
         !!(window as any).freighterApi;
}

/**
 * Conecta con Freighter Wallet
 */
export async function connectFreighter(): Promise<string> {
  const installed = await isFreighterInstalled();
  if (!installed) {
    throw new Error(
      'Freighter Wallet no está instalado o no se ha cargado. Por favor:\n' +
      '1. Instálalo desde https://freighter.app\n' +
      '2. Recarga la página después de instalarlo\n' +
      '3. Asegúrate de que la extensión esté habilitada'
    );
  }

  try {
    // Intentar múltiples formas de acceder a la API
    let api = (window as any).freighterApi || (window as any).freighter;
    
    if (!api) {
      // Esperar un poco más y reintentar
      await new Promise(resolve => setTimeout(resolve, 1000));
      api = (window as any).freighterApi || (window as any).freighter;
    }
    
    if (!api) {
      // Si aún no está disponible, puede ser que necesite permisos
      // Intentar inyectar un script para comunicarse con la extensión
      throw new Error(
        'Freighter API no disponible. Esto puede deberse a:\n\n' +
        '1. La extensión necesita permisos para este sitio\n' +
        '   → Haz clic en el ícono de Freighter en la barra de extensiones\n' +
        '   → Acepta los permisos si te los pide\n\n' +
        '2. Recarga la página completamente (Ctrl+Shift+R)\n\n' +
        '3. Si persiste, cierra y vuelve a abrir el navegador\n\n' +
        '4. Verifica que Freighter esté habilitado en chrome://extensions/'
      );
    }

    // Verificar que la API tenga los métodos necesarios
    if (!api.isConnected || !api.connect || !api.getPublicKey) {
      throw new Error('Freighter API incompleta. Por favor, actualiza Freighter a la última versión.');
    }

    const isConnected = await api.isConnected();
    if (!isConnected) {
      await api.connect();
    }
    const publicKey = await api.getPublicKey();
    
    if (!publicKey) {
      throw new Error('No se pudo obtener la clave pública. Intenta reconectar.');
    }
    
    return publicKey;
  } catch (error: any) {
    console.error('Error conectando Freighter:', error);
    
    // Mensajes de error más específicos
    if (error.message?.includes('User rejected') || error.message?.includes('rejected')) {
      throw new Error('Conexión cancelada por el usuario');
    }
    
    if (error.message?.includes('not installed')) {
      throw new Error(
        'Freighter Wallet no detectado. Asegúrate de:\n' +
        '1. Tener la extensión instalada\n' +
        '2. Recargar la página después de instalarla\n' +
        '3. Que la extensión esté habilitada en Chrome'
      );
    }
    
    throw new Error(error.message || 'Error al conectar Freighter Wallet. Intenta recargar la página.');
  }
}

/**
 * Desconecta Freighter Wallet
 */
export async function disconnectFreighter(): Promise<void> {
  const installed = await isFreighterInstalled();
  if (!installed) {
    return;
  }

  try {
    const api = (window as any).freighterApi;
    if (api) {
      await api.disconnect();
    }
  } catch (error) {
    console.error('Error desconectando Freighter:', error);
  }
}

/**
 * Obtiene la clave pública del wallet conectado
 */
export async function getPublicKey(): Promise<string | null> {
  const installed = await isFreighterInstalled();
  if (!installed) {
    return null;
  }

  try {
    const api = (window as any).freighterApi;
    if (!api) return null;
    
    const isConnected = await api.isConnected();
    if (!isConnected) {
      return null;
    }
    return await api.getPublicKey();
  } catch (error) {
    console.error('Error obteniendo clave pública:', error);
    return null;
  }
}

/**
 * Firma una transacción XDR con Freighter Wallet
 */
export async function signTransaction(
  xdr: string,
  network: 'testnet' | 'public' = 'testnet'
): Promise<string> {
  const installed = await isFreighterInstalled();
  if (!installed) {
    throw new Error('Freighter Wallet no está instalado');
  }

  try {
    const api = (window as any).freighterApi;
    if (!api) {
      throw new Error('Freighter API no disponible');
    }
    const signedXdr = await api.signTransaction(xdr, network);
    return signedXdr;
  } catch (error: any) {
    if (error.message?.includes('User rejected')) {
      throw new Error('Transacción cancelada por el usuario');
    }
    console.error('Error firmando transacción:', error);
    throw error;
  }
}

/**
 * Verifica si el wallet está conectado
 */
export async function isConnected(): Promise<boolean> {
  const installed = await isFreighterInstalled();
  if (!installed) {
    return false;
  }

  try {
    const api = (window as any).freighterApi;
    if (!api) return false;
    return await api.isConnected();
  } catch (error) {
    return false;
  }
}

