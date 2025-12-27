# Cómo Verificar que tu Wallet Existe en Stellar

## 🔍 Métodos de Verificación

### Método 1: Desde CodoChain (Más Fácil)

1. **Conecta tu wallet** en CodoChain (entrada manual)
2. **Ve a "Billetera"** (vendedor o comprador)
3. **Haz clic en "🔍 Verificar en Blockchain"**
4. **Verás**:
   - ✅ "Cuenta Verificada en Stellar Blockchain" (si existe)
   - ⚠️ "No Verificada Aún" (si no existe o no tiene fondos)

### Método 2: Stellar Explorer (Más Detallado)

1. **Abre este enlace** (reemplaza TU_DIRECCION):
   ```
   https://stellar.expert/explorer/public/account/TU_DIRECCION
   ```

2. **Si tu cuenta existe**, verás:
   - Información de la cuenta
   - Balances (XLM, USDC, etc.)
   - Historial de transacciones
   - Operaciones realizadas

3. **Si no existe**, verás:
   - Error 404
   - Mensaje de "Account not found"

### Método 3: Stellar Laboratory

1. Ve a: https://laboratory.stellar.org
2. Ve a la sección **"Account Viewer"**
3. Ingresa tu dirección pública
4. Haz clic en "Fetch Account"
5. Verás toda la información de tu cuenta

### Método 4: Horizon API Directamente

Abre en tu navegador (reemplaza TU_DIRECCION):
```
https://horizon-testnet.stellar.org/accounts/TU_DIRECCION
```

**Si existe**: Verás un JSON con información de la cuenta  
**Si no existe**: Verás un error 404

## ✅ Qué Significa Cada Resultado

### "Cuenta Verificada" ✅
- Tu cuenta existe en la blockchain Stellar
- Tiene al menos 1 XLM
- Puedes ver balances reales
- Puedes ver transacciones reales

### "No Verificada" ⚠️
- Tu cuenta no existe aún en la blockchain
- **Razón común**: No tiene fondos
- **Solución**: Obtén fondos de prueba desde Friendbot

### Error 404
- La cuenta no existe en la blockchain
- Es normal si nunca ha recibido fondos
- Necesitas obtener fondos para que exista

## 💰 Cómo Hacer que tu Cuenta Exista

### Paso 1: Obtén Fondos de Prueba

1. Ve a: https://laboratory.stellar.org/#account-creator?network=test
2. Pega tu dirección de Albedo
3. Haz clic en "Fund Account"
4. Recibirás 10,000 XLM de prueba

### Paso 2: Espera unos segundos

- La transacción tarda 3-5 segundos
- Tu cuenta se creará automáticamente

### Paso 3: Verifica de nuevo

- Vuelve a CodoChain
- Haz clic en "Verificar en Blockchain"
- Ahora debería decir "Cuenta Verificada" ✅

## 📊 Información que Verás si Existe

### En CodoChain:
```
✅ Cuenta Verificada en Stellar Blockchain

• Balance XLM: 10,000.0000000 (desde blockchain)
• Balance USDC: 0.00 (desde blockchain)
• Transacciones encontradas: 1
```

### En Stellar Explorer:
- **Account ID**: Tu dirección pública
- **Balance**: XLM y otros assets
- **Sequence Number**: Número de secuencia
- **Subentry Count**: Contadores
- **Flags**: Permisos de la cuenta
- **Signers**: Firmantes
- **Data**: Datos personalizados
- **Transacciones**: Historial completo

## 🔗 Enlaces Directos

### Para Obtener Fondos:
- **Friendbot Testnet**: https://laboratory.stellar.org/#account-creator?network=test

### Para Verificar:
- **Stellar Explorer**: https://stellar.expert/explorer/public/account/TU_DIRECCION
- **Stellar Laboratory**: https://laboratory.stellar.org
- **Horizon API**: https://horizon-testnet.stellar.org/accounts/TU_DIRECCION

## 💡 Tips

- **Testnet vs Mainnet**: Los fondos de prueba son solo para testnet, no tienen valor real
- **Tiempo de espera**: Después de obtener fondos, espera 5-10 segundos antes de verificar
- **Múltiples verificaciones**: Puedes verificar cuantas veces quieras, es gratuito

---

**Después de obtener fondos, tu cuenta existirá y podrás verificar que es real en la blockchain.**

