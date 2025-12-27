# Integración con Soroban Smart Contracts

## ¿Qué es Soroban?

Soroban es la plataforma de smart contracts de Stellar, escrita en Rust. Permite crear contratos inteligentes que se ejecutan en la red Stellar para automatizar lógica de negocio compleja.

## ¿Por qué Soroban para CodoChain?

### Casos de Uso en CodoChain

1. **Distribución Automática de Pagos**
   - Cuando una factura vence y se recibe el pago, Soroban distribuye automáticamente los fondos a:
     - Inversores (proporcional a su participación)
     - Plataforma (comisión del 1%)
     - Partner Legal (comisión del 1%)

2. **Gestión de Vencimientos**
   - Monitoreo automático de fechas de vencimiento
   - Notificaciones y alertas
   - Ejecución automática de pagos al vencimiento

3. **Validación de Facturas**
   - Verificación de datos de factura antes de tokenización
   - Control de límites y reglas de negocio

4. **Escrow Inteligente**
   - Custodia de fondos hasta el vencimiento
   - Liberación automática según condiciones

## Arquitectura Propuesta

```
┌─────────────────────────────────────────┐
│         Frontend (React)                │
│  - Tokenizar Factura                    │
│  - Invertir en Factura                  │
│  - Ver Balances                         │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│    Stellar SDK (JavaScript)             │
│  - Asset Issuance (Tokenización)        │
│  - Transacciones                        │
│  - Consultas de Blockchain              │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│    Soroban Smart Contracts (Rust)       │
│  ┌──────────────────────────────────┐   │
│  │ InvoicePaymentContract           │   │
│  │ - distributePayment()           │   │
│  │ - calculateShares()              │   │
│  └──────────────────────────────────┘   │
│  ┌──────────────────────────────────┐   │
│  │ InvoiceEscrowContract           │   │
│  │ - lockFunds()                    │   │
│  │ - releaseOnMaturity()            │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## Ejemplo de Smart Contract (Pseudocódigo)

### InvoicePaymentContract

```rust
// Contrato para distribución automática de pagos
contract InvoicePaymentContract {
    // Distribuye el pago de una factura vencida
    pub fn distribute_payment(
        env: Env,
        invoice_id: String,
        total_payment: i128,
        holders: Vec<Address>,
        shares: Vec<i128>
    ) {
        // Validar que el pago es correcto
        require!(total_payment > 0, PaymentError::InvalidAmount);
        
        // Calcular y distribuir a cada holder
        for (holder, share) in holders.iter().zip(shares.iter()) {
            let amount = (total_payment * share) / 10000; // shares en basis points
            env.invoke_contract(
                &USDC_ASSET,
                &transfer,
                &[holder.clone(), amount]
            );
        }
        
        // Pagar comisiones
        let platform_fee = total_payment * 100 / 10000; // 1%
        let legal_fee = total_payment * 100 / 10000; // 1%
        
        env.invoke_contract(
            &USDC_ASSET,
            &transfer,
            &[PLATFORM_ADDRESS, platform_fee]
        );
        
        env.invoke_contract(
            &USDC_ASSET,
            &transfer,
            &[LEGAL_PARTNER_ADDRESS, legal_fee]
        );
    }
}
```

## Integración con el Frontend

### Llamar a un Smart Contract desde JavaScript

```typescript
import { Contract, Networks } from '@stellar/stellar-sdk';

// Cargar el contrato
const contract = new Contract(contractId);

// Invocar función del contrato
const result = await contract.invoke({
  method: 'distribute_payment',
  args: [
    invoiceId,
    totalPayment,
    holders,
    shares
  ],
  signAndSend: true
});
```

## Recursos para Desarrollo

### Documentación Oficial
- [Soroban Documentation](https://developers.stellar.org/docs/smart-contracts)
- [Soroban Examples](https://github.com/stellar/soroban-examples)

### Herramientas
- **Stellar Laboratory**: https://laboratory.stellar.org
- **Scaffold Stellar**: Plantillas para dApps
- **Soroban CLI**: Herramientas de línea de comandos

### Tutoriales
- [Cómo crear tu primer smart contract en Stellar](https://developers.stellar.org/docs/smart-contracts/getting-started)

## Estado Actual del Proyecto

### ✅ Implementado
- Integración con Stellar SDK
- Asset Issuance para tokenización
- Integración con Freighter Wallet

### 🚧 En Desarrollo
- Smart contracts en Soroban
- Distribución automática de pagos
- Sistema de escrow

### 📋 Próximos Pasos

1. **Desarrollar Smart Contracts**
   - Contrato de distribución de pagos
   - Contrato de escrow
   - Contrato de validación

2. **Desplegar en Testnet**
   - Deploy de contratos en Soroban testnet
   - Testing exhaustivo

3. **Integrar con Frontend**
   - Llamadas a contratos desde React
   - Manejo de eventos y actualizaciones

## Notas Importantes

- **Para la Ideatón**: No es obligatorio tener smart contracts desplegados
- **Evaluación**: Se valora la idea, viabilidad y uso correcto de Stellar
- **Prototipo**: El frontend funcional + explicación de arquitectura es suficiente

## Ejemplo de Flujo Completo

1. **Vendedor tokeniza factura**
   - Frontend → Stellar SDK → Asset Issuance
   - Se crea un Asset único para la factura

2. **Inversor compra tokens**
   - Frontend → Stellar SDK → Transfer de tokens
   - Tokens se transfieren del vendedor al inversor

3. **Factura vence y se paga**
   - Partner Legal recibe pago en USDC
   - Frontend → Soroban Contract → Distribución automática
   - Cada inversor recibe su parte proporcional

