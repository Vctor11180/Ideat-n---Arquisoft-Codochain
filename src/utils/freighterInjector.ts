/**
 * Utilidad para intentar inyectar o acceder a la API de Freighter
 * cuando no está disponible automáticamente
 */

/**
 * Intenta acceder a la API de Freighter de múltiples formas
 */
export async function tryGetFreighterApi(): Promise<any> {
  // Método 1: window.freighterApi (estándar)
  if ((window as any).freighterApi) {
    return (window as any).freighterApi;
  }

  // Método 2: Esperar un poco y verificar de nuevo
  await new Promise(resolve => setTimeout(resolve, 1000));
  if ((window as any).freighterApi) {
    return (window as any).freighterApi;
  }

  // Método 3: Intentar inyectar un script para comunicarse con la extensión
  // Esto puede funcionar si Freighter usa content scripts
  try {
    // Crear un elemento script para comunicarse con la extensión
    const script = document.createElement('script');
    script.textContent = `
      (function() {
        if (window.freighterApi) {
          window.__FREIGHTER_AVAILABLE__ = true;
        } else {
          // Intentar acceder a través del objeto chrome
          if (typeof chrome !== 'undefined' && chrome.runtime) {
            try {
              chrome.runtime.sendMessage('bcacfldlkkdogcmkkibnjlaofblbjlfd', {type: 'ping'}, function(response) {
                if (response) {
                  window.__FREIGHTER_AVAILABLE__ = true;
                }
              });
            } catch(e) {}
          }
        }
      })();
    `;
    document.head.appendChild(script);
    document.head.removeChild(script);
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if ((window as any).__FREIGHTER_AVAILABLE__) {
      return (window as any).freighterApi;
    }
  } catch (e) {
    console.error('Error intentando inyectar script:', e);
  }

  return null;
}

/**
 * Verifica si Freighter está instalado verificando el DOM o extensiones
 */
export function checkFreighterInstalled(): boolean {
  // Verificar si hay algún indicador de que Freighter está instalado
  // Esto es una verificación básica, no garantiza que la API esté disponible
  
  // Método 1: Verificar window.freighterApi
  if ((window as any).freighterApi) {
    return true;
  }

  // Método 2: Verificar si hay scripts de Freighter inyectados
  const scripts = Array.from(document.querySelectorAll('script'));
  const hasFreighterScript = scripts.some(script => 
    script.src?.includes('freighter') || 
    script.textContent?.includes('freighter')
  );

  // Método 3: Verificar extensiones instaladas (solo funciona en algunos contextos)
  try {
    if (typeof chrome !== 'undefined' && chrome.runtime) {
      // Intentar comunicarse con la extensión
      chrome.runtime.sendMessage(
        'bcacfldlkkdogcmkkibnjlaofblbjlfd', // ID de Freighter
        { type: 'ping' },
        (response) => {
          if (chrome.runtime.lastError) {
            // La extensión no responde, pero puede estar instalada
            return false;
          }
          return true;
        }
      );
    }
  } catch (e) {
    // Ignorar errores
  }

  return false;
}

