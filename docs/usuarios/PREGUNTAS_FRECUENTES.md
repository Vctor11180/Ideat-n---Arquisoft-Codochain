# Preguntas Frecuentes - CodoChain

## 🔐 Sobre la Conexión de Wallet

### ¿Por qué no puedo conectar Freighter automáticamente?

**Respuesta**: Freighter está instalado pero no expone su API (`window.freighterApi` es `undefined`). Esto es un problema de la extensión, no del código.

**Solución**: Usa la entrada manual de clave pública. Es igual de válida y funcional.

### ¿La entrada manual es solo un "login tradicional"?

**NO**. La entrada manual:
- ✅ Valida el formato de clave Stellar
- ✅ Consulta la blockchain real de Stellar
- ✅ Obtiene balances reales desde Horizon API
- ✅ Verifica que la cuenta existe
- ✅ Muestra transacciones reales

**Diferencia con login tradicional**:
- Login tradicional: Solo guarda un ID en base de datos
- Conexión Stellar: Consulta la blockchain real

### ¿Por qué mi cuenta "no existe" en Stellar?

**Respuesta**: En Stellar, una cuenta no existe en la blockchain hasta que:
- Tiene al menos **1 XLM**
- Ha realizado al menos **1 transacción**

Si tu wallet nunca ha recibido fondos, la cuenta no existe aún. Esto es **normal**.

**Solución**: Obtén fondos de prueba desde:
https://laboratory.stellar.org/#account-creator?network=test

### ¿Puedo usar mi wallet sin fondos?

**SÍ**. Puedes:
- ✅ Conectar tu wallet
- ✅ Explorar la plataforma
- ✅ Ver todas las funcionalidades
- ✅ Demostrar el flujo completo

Los fondos solo son necesarios para transacciones reales.

## 🛠️ Sobre el Desarrollo

### ¿Cómo ejecuto el proyecto en localhost?

```bash
npm install
npm run dev
```

Luego abre: `http://localhost:3000`

Ver: `GUIA_EJECUCION_LOCAL.md`

### ¿Por qué me sale "Server is not a constructor"?

**Respuesta**: Ya está corregido. El problema era que en Stellar SDK 14.4.3, `Server` fue reemplazado por `Horizon.Server`.

**Solución**: Ya está implementado. Si persiste, recarga la página.

### ¿Cómo verifico que realmente estoy conectado a Stellar?

1. Conecta tu wallet (manual o automática)
2. Ve a "Billetera"
3. Haz clic en "🔍 Verificar en Blockchain"
4. Verás si tu cuenta existe y tus balances reales

O abre directamente:
```
https://stellar.expert/explorer/public/account/TU_DIRECCION
```

## 💰 Sobre Fondos

### ¿Necesito fondos para la Ideatón?

**NO**. Puedes:
- Usar modo invitado
- Conectar wallet sin fondos
- Explorar toda la plataforma

Los fondos solo son necesarios para transacciones reales.

### ¿Cómo obtengo fondos de prueba?

1. Ve a: https://laboratory.stellar.org/#account-creator?network=test
2. Pega tu dirección Stellar
3. Haz clic en "Fund Account"
4. Recibirás 10,000 XLM de prueba (solo testnet)

## 🔧 Sobre Freighter

### ¿Por qué Freighter no se detecta?

**Posibles razones**:
1. La extensión no está inyectando su API
2. Problema de permisos
3. Bug en la versión de Freighter
4. Necesita ser activada manualmente

**Solución**: Usa entrada manual o modo invitado.

### ¿Necesito la app de escritorio de Freighter?

**NO**. Solo necesitas la extensión del navegador.

### ¿Puedo usar MetaMask o Core Wallet?

**NO**. MetaMask y Core Wallet NO son compatibles con Stellar.

Necesitas wallets específicas de Stellar:
- Freighter (recomendada)
- LOBSTR
- Albedo
- xBull

## 📱 Sobre la Aplicación

### ¿Cómo cambio entre vendedor y comprador?

1. Haz clic en tu perfil (arriba a la derecha)
2. Selecciona "Cambiar Perfil"
3. Elige vendedor o comprador

### ¿Los datos son reales o mock?

**Depende**:
- **Balances**: Si tienes wallet conectada, se consultan desde Stellar (reales)
- **Facturas**: Datos mock para demostración
- **Transacciones**: Si tienes wallet con transacciones, se muestran reales

### ¿Puedo tokenizar facturas reales?

**No en este prototipo**. Para tokenización real necesitarías:
- Backend API
- Cuenta issuer de la plataforma
- Smart contracts desplegados
- Fondos reales

Para la Ideatón, el prototipo es suficiente.

## 🎯 Para la Ideatón

### ¿Es suficiente el modo invitado?

**SÍ**. Para la Ideatón puedes:
- Usar modo invitado
- Mostrar toda la funcionalidad
- Explicar cómo funcionaría en producción

### ¿Qué debo explicar en el pitch?

1. El problema que resuelves
2. Cómo funciona la solución
3. Por qué Stellar es clave
4. Demo del flujo (puede ser en modo invitado)
5. Impacto en LATAM

### ¿Necesito tener todo funcionando al 100%?

**NO**. Según los requisitos:
- ✅ Idea estructurada
- ✅ Prototipo funcional
- ✅ Explicación de uso de Stellar
- ❌ NO es obligatorio: Deploy completo, smart contracts funcionales

---

**¿Tienes más preguntas?** Revisa los otros documentos en `docs/`

