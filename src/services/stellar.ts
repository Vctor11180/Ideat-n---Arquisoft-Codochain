/**
 * Servicio de Stellar para CodoChain
 * Maneja transacciones, tokenización y operaciones con la blockchain Stellar
 */

import {
  Asset,
  Keypair,
  Operation,
  TransactionBuilder,
  Networks,
  BASE_FEE,
  Memo,
  Account,
  Horizon,
} from '@stellar/stellar-sdk';

// Configuración de red (testnet para desarrollo, mainnet para producción)
export const STELLAR_NETWORK = import.meta.env.VITE_STELLAR_NETWORK || 'testnet';
export const HORIZON_URL = 
  STELLAR_NETWORK === 'testnet' 
    ? 'https://horizon-testnet.stellar.org'
    : 'https://horizon.stellar.org';

// USDC en Stellar (testnet y mainnet)
export const USDC_ISSUER = 
  STELLAR_NETWORK === 'testnet'
    ? 'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5' // Testnet USDC
    : 'GA5ZSEJYB37JRC5AVCIA5MOP4RHTM335X2KGX3IHOJAPP5RE34K4KZVN'; // Mainnet USDC

export const USDC_ASSET = new Asset('USDC', USDC_ISSUER);

// Servidor de Stellar (usando Horizon.Server)
const server = new Horizon.Server(HORIZON_URL);

/**
 * Obtiene el balance de una cuenta en XLM y USDC
 */
export async function getAccountBalances(publicKey: string): Promise<{
  xlm: number;
  usdc: number;
}> {
  try {
    const account = await server.loadAccount(publicKey);
    
    let xlmBalance = 0;
    let usdcBalance = 0;

    account.balances.forEach((balance: any) => {
      if (balance.asset_type === 'native') {
        xlmBalance = parseFloat(balance.balance);
      } else if (
        balance.asset_code === 'USDC' &&
        balance.asset_issuer === USDC_ISSUER
      ) {
        usdcBalance = parseFloat(balance.balance);
      }
    });

    return { xlm: xlmBalance, usdc: usdcBalance };
  } catch (error) {
    console.error('Error obteniendo balances:', error);
    return { xlm: 0, usdc: 0 };
  }
}

/**
 * Crea un Asset personalizado para tokenizar una factura
 * Cada factura se representa como un token único en Stellar
 */
export function createInvoiceAsset(invoiceId: string, issuerPublicKey: string): Asset {
  // El código del asset es el ID de la factura (máximo 12 caracteres en Stellar)
  const assetCode = invoiceId.substring(0, 12).toUpperCase().replace(/[^A-Z0-9]/g, '');
  return new Asset(assetCode, issuerPublicKey);
}

/**
 * Tokeniza una factura creando un Asset en Stellar
 * Esto emite tokens que representan la factura
 */
export async function tokenizeInvoice(
  issuerKeypair: Keypair,
  invoiceId: string,
  totalAmount: number,
  recipientPublicKey: string
): Promise<string> {
  try {
    const sourceAccount = await server.loadAccount(issuerKeypair.publicKey());
    
    // Crear el asset de la factura
    const invoiceAsset = createInvoiceAsset(invoiceId, issuerKeypair.publicKey());
    
    // Crear transacción para emitir los tokens
    const transaction = new TransactionBuilder(sourceAccount, {
      fee: BASE_FEE,
      networkPassphrase: STELLAR_NETWORK === 'testnet' 
        ? Networks.TESTNET 
        : Networks.PUBLIC,
    })
      .addOperation(
        Operation.payment({
          destination: recipientPublicKey,
          asset: invoiceAsset,
          amount: totalAmount.toFixed(7), // Stellar usa 7 decimales
        })
      )
      .addMemo(Memo.text(`Invoice:${invoiceId}`))
      .setTimeout(30)
      .build();

    // La transacción debe ser firmada por Freighter Wallet en el frontend
    // Retornamos la transacción XDR para que Freighter la firme
    return transaction.toXDR();
  } catch (error) {
    console.error('Error tokenizando factura:', error);
    throw error;
  }
}

/**
 * Transfiere tokens de factura de un usuario a otro (compra de inversión)
 */
export async function transferInvoiceTokens(
  sourcePublicKey: string,
  destinationPublicKey: string,
  invoiceAsset: Asset,
  amount: number,
  invoiceId: string
): Promise<string> {
  try {
    const sourceAccount = await server.loadAccount(sourcePublicKey);
    
    const transaction = new TransactionBuilder(sourceAccount, {
      fee: BASE_FEE,
      networkPassphrase: STELLAR_NETWORK === 'testnet' 
        ? Networks.TESTNET 
        : Networks.PUBLIC,
    })
      .addOperation(
        Operation.payment({
          destination: destinationPublicKey,
          asset: invoiceAsset,
          amount: amount.toFixed(7),
        })
      )
      .addMemo(Memo.text(`Investment:${invoiceId}`))
      .setTimeout(30)
      .build();

    return transaction.toXDR();
  } catch (error) {
    console.error('Error transfiriendo tokens:', error);
    throw error;
  }
}

/**
 * Paga una factura vencida distribuyendo USDC a los holders de tokens
 */
export async function distributePayment(
  issuerKeypair: Keypair,
  invoiceAsset: Asset,
  totalPayment: number,
  holders: Array<{ address: string; share: number }>
): Promise<string> {
  try {
    const sourceAccount = await server.loadAccount(issuerKeypair.publicKey());
    const operations: Operation[] = [];

    // Crear pagos proporcionales a cada holder
    holders.forEach((holder) => {
      const amount = (totalPayment * holder.share).toFixed(7);
      operations.push(
        Operation.payment({
          destination: holder.address,
          asset: USDC_ASSET,
          amount: amount,
        })
      );
    });

    const transaction = new TransactionBuilder(sourceAccount, {
      fee: BASE_FEE * operations.length,
      networkPassphrase: STELLAR_NETWORK === 'testnet' 
        ? Networks.TESTNET 
        : Networks.PUBLIC,
    })
      .addOperations(operations)
      .addMemo(Memo.text('Invoice Payment Distribution'))
      .setTimeout(30)
      .build();

    return transaction.toXDR();
  } catch (error) {
    console.error('Error distribuyendo pago:', error);
    throw error;
  }
}

/**
 * Verifica si una cuenta existe en Stellar
 */
export async function accountExists(publicKey: string): Promise<boolean> {
  try {
    await server.loadAccount(publicKey);
    return true;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return false;
    }
    throw error;
  }
}

/**
 * Obtiene información de una transacción
 */
export async function getTransaction(transactionHash: string) {
  try {
    return await server.transactions().transaction(transactionHash).call();
  } catch (error) {
    console.error('Error obteniendo transacción:', error);
    return null;
  }
}

/**
 * Obtiene el historial de transacciones de una cuenta
 */
export async function getAccountTransactions(publicKey: string, limit: number = 10) {
  try {
    const transactions = await server
      .transactions()
      .forAccount(publicKey)
      .limit(limit)
      .order('desc')
      .call();
    
    // Procesar transacciones para obtener información útil
    const processedTransactions = transactions.records.map((tx: any) => {
      // Buscar operaciones de pago en la transacción
      const paymentOps = tx.operations?.filter((op: any) => 
        op.type === 'payment' || op.type_i === 1
      ) || [];
      
      // Obtener el primer pago relevante
      const payment = paymentOps.find((op: any) => 
        op.to === publicKey || op.destination === publicKey
      ) || paymentOps[0];
      
      let amount = 0;
      let assetCode = 'XLM';
      
      if (payment) {
        if (payment.asset_type === 'native' || payment.asset_type === 'native') {
          amount = parseFloat(payment.amount || '0');
          assetCode = 'XLM';
        } else {
          amount = parseFloat(payment.amount || '0');
          assetCode = payment.asset_code || 'UNKNOWN';
        }
      }
      
      return {
        id: tx.id,
        hash: tx.hash,
        created_at: tx.created_at,
        amount: amount.toString(),
        asset_code: assetCode,
        type: payment ? (payment.to === publicKey || payment.destination === publicKey ? 'payment_received' : 'payment_sent') : 'unknown',
        source_account: tx.source_account,
        operation_count: tx.operation_count,
      };
    });
    
    return processedTransactions;
  } catch (error) {
    console.error('Error obteniendo transacciones:', error);
    return [];
  }
}

// Exportar server para uso en otros módulos
export { server };

