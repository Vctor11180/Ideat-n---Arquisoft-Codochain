# Guía Paso a Paso: Usar Albedo con CodoChain

## 🎯 Objetivo

Conectar tu wallet Albedo con CodoChain usando la entrada manual de clave pública.

## 📋 Pasos Detallados

### Paso 1: Abrir Albedo

1. Ve a: **https://albedo.link**
2. Se abrirá la página de Albedo en tu navegador

### Paso 2: Crear o Importar Wallet

**Si es tu primera vez**:
1. Haz clic en "Create New Wallet" o "Crear Nueva Wallet"
2. Se generará una frase semilla (seed phrase)
3. **GUARDA esta frase semilla en un lugar seguro**
4. Confirma que la guardaste
5. Tu wallet estará lista

**Si ya tienes una wallet**:
1. Haz clic en "Import Wallet" o "Importar Wallet"
2. Ingresa tu frase semilla
3. Tu wallet se cargará

### Paso 3: Obtener tu Dirección Pública

1. Una vez en Albedo, verás tu **dirección pública Stellar**
2. Debe empezar con **"G"** y tener **56 caracteres**
3. Ejemplo: `GCV2APPZO6JSKFJQ4745MQPGMDPRUQPDNDQBL4A627SD6JPLKQF6OV7V`
4. **Copia esta dirección** (haz clic derecho → Copiar, o selecciona y Ctrl+C)

### Paso 4: Conectar en CodoChain

1. Ve a CodoChain: `http://localhost:3000/shared/login`
2. Haz clic en **"Ingresar clave pública manualmente"** (debajo del botón principal)
3. Se abrirá un modal
4. **Pega tu dirección** de Albedo (Ctrl+V)
5. Haz clic en **"Conectar"**

### Paso 5: Verificar Conexión

1. Después de conectar, serás redirigido a la selección de perfil
2. Elige "Vendedor" o "Comprador"
3. Ve a **"Billetera"**
4. Haz clic en **"🔍 Verificar en Blockchain"**
5. Verás si tu cuenta existe y tus balances reales

## ✅ Ventajas de Albedo

- ✅ No requiere extensión
- ✅ Funciona directamente en el navegador
- ✅ Muy fácil de usar
- ✅ No tiene problemas de detección como Freighter
- ✅ Puedes usar la misma dirección en CodoChain

## 🔍 Verificar que Funciona

### En CodoChain:
1. Ve a "Billetera"
2. Haz clic en "Verificar en Blockchain"
3. Verás información de tu cuenta

### En Stellar Explorer:
Abre este enlace (reemplaza TU_DIRECCION):
```
https://stellar.expert/explorer/public/account/TU_DIRECCION
```

## 💡 Tips

- **Guarda tu frase semilla**: Es la única forma de recuperar tu wallet
- **Usa la misma dirección**: Una vez que tengas tu dirección de Albedo, puedes usarla siempre en CodoChain
- **No necesitas fondos**: Puedes usar Albedo sin fondos para explorar CodoChain

## 🆘 Si Tienes Problemas

### "La clave no tiene el formato correcto"
- Verifica que empiece con "G"
- Verifica que tenga exactamente 56 caracteres
- No incluyas espacios al inicio o final

### "Cuenta no existe en blockchain"
- Esto es normal si tu wallet nunca ha recibido fondos
- Puedes usar la plataforma igual
- Si quieres que exista, obtén fondos de prueba desde:
  https://laboratory.stellar.org/#account-creator?network=test

---

**¡Listo! Con Albedo deberías poder conectar sin problemas.**

