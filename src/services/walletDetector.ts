/**
 * Servicio para detectar y conectar con diferentes wallets de Stellar
 * Soporta: Freighter, LOBSTR, y otras wallets compatibles
 */

import { connectFreighter, isFreighterInstalled } from './freighter';

export type WalletType = 'freighter' | 'lobstr' | 'albedo' | 'xbull' | 'unknown';

export interface WalletInfo {
  type: WalletType;
  name: string;
  installed: boolean;
  connect: () => Promise<string>;
}

/**
 * Detecta todas las wallets de Stellar disponibles
 */
export async function detectWallets(): Promise<WalletInfo[]> {
  const wallets: WalletInfo[] = [];

  // Freighter Wallet
  const freighterInstalled = await isFreighterInstalled();
  wallets.push({
    type: 'freighter',
    name: 'Freighter Wallet',
    installed: freighterInstalled,
    connect: connectFreighter,
  });

  // LOBSTR Wallet (detecta si está disponible)
  const lobstrInstalled = typeof (window as any).lobstr !== 'undefined';
  wallets.push({
    type: 'lobstr',
    name: 'LOBSTR Wallet',
    installed: lobstrInstalled,
    connect: async () => {
      if (!lobstrInstalled) {
        throw new Error('LOBSTR Wallet no está instalado');
      }
      // Implementación para LOBSTR si es necesario
      throw new Error('LOBSTR Wallet aún no está soportado completamente');
    },
  });

  // Albedo Wallet
  const albedoInstalled = typeof (window as any).albedo !== 'undefined';
  wallets.push({
    type: 'albedo',
    name: 'Albedo Wallet',
    installed: albedoInstalled,
    connect: async () => {
      if (!albedoInstalled) {
        throw new Error('Albedo Wallet no está instalado');
      }
      throw new Error('Albedo Wallet aún no está soportado completamente');
    },
  });

  return wallets;
}

/**
 * Obtiene la primera wallet disponible
 */
export async function getAvailableWallet(): Promise<WalletInfo | null> {
  const wallets = await detectWallets();
  return wallets.find(w => w.installed) || null;
}

/**
 * Información sobre wallets compatibles con Stellar
 */
export const WALLET_INFO = {
  freighter: {
    name: 'Freighter Wallet',
    url: 'https://freighter.app',
    description: 'Wallet oficial recomendada por Stellar',
    supports: ['Browser Extension', 'Desktop App'],
  },
  lobstr: {
    name: 'LOBSTR Wallet',
    url: 'https://lobstr.co',
    description: 'Wallet móvil y web popular',
    supports: ['Mobile App', 'Web'],
  },
  albedo: {
    name: 'Albedo',
    url: 'https://albedo.link',
    description: 'Wallet web sin extensiones',
    supports: ['Web'],
  },
  xbull: {
    name: 'xBull Wallet',
    url: 'https://xbull.app',
    description: 'Wallet para Stellar',
    supports: ['Browser Extension'],
  },
};

/**
 * Nota sobre MetaMask y Core Wallet:
 * 
 * - MetaMask: NO es compatible con Stellar (solo funciona con Ethereum/EVM)
 * - Core Wallet: Puede tener soporte limitado, pero no es nativo de Stellar
 * 
 * Para Stellar, necesitas wallets específicas como:
 * - Freighter (recomendada, oficial)
 * - LOBSTR (popular, móvil y web)
 * - Albedo (web, sin extensiones)
 * - xBull (extensión de navegador)
 */

