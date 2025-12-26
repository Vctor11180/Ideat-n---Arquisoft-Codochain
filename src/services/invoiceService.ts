/**
 * Servicio de alto nivel para operaciones con facturas
 * Combina Stellar SDK y Freighter Wallet para operaciones completas
 */

import { tokenizeInvoice, transferInvoiceTokens, createInvoiceAsset, getAccountBalances, server } from './stellar';
import { signTransaction, getPublicKey } from './freighter';
import { Networks } from '@stellar/stellar-sdk';
import { STELLAR_NETWORK } from './stellar';

export interface TokenizeInvoiceParams {
  invoiceId: string;
  totalAmount: number;
  discount: number;
  dueDate: string;
  description: string;
}

export interface InvestInInvoiceParams {
  invoiceId: string;
  invoiceAssetCode: string;
  issuerPublicKey: string;
  amount: number;
  sellerPublicKey: string;
}

/**
 * Tokeniza una factura completa
 * 1. Crea el asset en Stellar
 * 2. Emite los tokens
 * 3. Firma con Freighter
 * 4. Envía la transacción
 */
export async function tokenizeInvoiceComplete(
  params: TokenizeInvoiceParams
): Promise<{ transactionHash: string; assetCode: string }> {
  try {
    const walletPublicKey = await getPublicKey();
    if (!walletPublicKey) {
      throw new Error('Wallet no conectado');
    }

    // NOTA: En producción, el issuer debería ser una cuenta controlada por la plataforma
    // Para la Ideatón, usamos un enfoque simplificado donde el usuario emite el asset
    // En producción real, necesitarías:
    // 1. Una cuenta issuer de la plataforma (Keypair)
    // 2. Trustline del usuario hacia el asset
    // 3. Operación de payment desde el issuer al usuario
    
    // Por ahora, retornamos un XDR simulado que se puede usar para demostración
    // En producción real, esto requeriría el Keypair del issuer
    throw new Error(
      'Tokenización real requiere configuración de cuenta issuer. ' +
      'Para la Ideatón, esta funcionalidad está documentada pero requiere setup adicional.'
    );

    // Firmar con Freighter
    const signedXdr = await signTransaction(xdr, STELLAR_NETWORK as 'testnet' | 'public');

    // Enviar transacción
    const transaction = server.transactions().transaction(signedXdr);
    const result = await transaction.call();

    const assetCode = params.invoiceId.substring(0, 12).toUpperCase().replace(/[^A-Z0-9]/g, '');

    return {
      transactionHash: result.hash,
      assetCode,
    };
  } catch (error: any) {
    console.error('Error tokenizando factura:', error);
    throw new Error(error.message || 'Error al tokenizar la factura');
  }
}

/**
 * Invierte en una factura tokenizada
 * Transfiere tokens de factura del vendedor al comprador
 * 
 * NOTA: Requiere que el comprador tenga trustline hacia el asset de la factura
 */
export async function investInInvoice(
  params: InvestInInvoiceParams
): Promise<{ transactionHash: string }> {
  try {
    const buyerPublicKey = await getPublicKey();
    if (!buyerPublicKey) {
      throw new Error('Wallet no conectado');
    }

    const { createInvoiceAsset } = await import('./stellar');
    const invoiceAsset = createInvoiceAsset(params.invoiceAssetCode, params.issuerPublicKey);

    // Crear transacción de transferencia
    // NOTA: En producción, esto requeriría:
    // 1. Verificar trustline del comprador
    // 2. Crear transacción desde el vendedor (no desde el comprador)
    // 3. El vendedor firma la transacción de venta
    
    // Por ahora, retornamos un error informativo
    throw new Error(
      'Inversión real requiere configuración de trustlines y cuenta del vendedor. ' +
      'Para la Ideatón, esta funcionalidad está documentada pero requiere setup adicional.'
    );
  } catch (error: any) {
    console.error('Error invirtiendo en factura:', error);
    throw new Error(error.message || 'Error al realizar la inversión');
  }
}

/**
 * Obtiene el balance completo de una cuenta (XLM + USDC + tokens de facturas)
 */
export async function getWalletBalance(publicKey: string) {
  try {
    const balances = await getAccountBalances(publicKey);
    
    // TODO: Obtener también balances de tokens de facturas personalizados
    // Esto requiere iterar sobre todos los assets de la cuenta
    
    return balances;
  } catch (error) {
    console.error('Error obteniendo balance:', error);
    return { xlm: 0, usdc: 0 };
  }
}

