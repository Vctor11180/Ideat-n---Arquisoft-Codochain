# Solución: Freighter Instalado pero No Detectado

## 🔍 Problema

Freighter está instalado y activo como extensión, pero `window.freighterApi` es `undefined` en la consola.

## ✅ Soluciones (en orden de probabilidad)

### Solución 1: Dar Permisos a Freighter (MÁS COMÚN)

**El problema**: Freighter necesita permisos explícitos para acceder a `localhost:3000`.

**Pasos**:

1. **Haz clic en el ícono de Freighter** en la barra de extensiones (arriba a la derecha)
2. Si aparece un mensaje pidiendo permisos, **acepta**
3. **Recarga la página** de CodoChain (`Ctrl + Shift + R`)

### Solución 2: Habilitar Acceso al Sitio

1. Ve a `chrome://extensions/` (copia y pega en la barra de direcciones)
2. Busca "Freighter"
3. Haz clic en "Detalles" o en los tres puntos `...`
4. Busca la opción "Permitir acceso a URL de archivos"
5. Actívala si está desactivada
6. Recarga la página

### Solución 3: Recargar la Extensión

1. Ve a `chrome://extensions/`
2. Busca "Freighter"
3. Haz clic en el botón de **recargar** (ícono circular con flecha)
4. Vuelve a CodoChain y recarga la página

### Solución 4: Reiniciar Navegador

1. **Cierra completamente** Chrome/Edge (todas las ventanas)
2. Vuelve a abrirlo
3. Abre CodoChain de nuevo
4. Intenta conectar

### Solución 5: Verificar Versión de Freighter

1. Ve a `chrome://extensions/`
2. Busca "Freighter"
3. Verifica que esté actualizada
4. Si hay actualización disponible, actualízala

### Solución 6: Modo de Desarrollo (Si aplica)

Si Freighter está en modo de desarrollo:
1. Ve a `chrome://extensions/`
2. Activa "Modo de desarrollador" (arriba a la derecha)
3. Busca Freighter
4. Verifica que no tenga errores

## 🔧 Verificación Rápida

Abre la consola (F12) y ejecuta:

```javascript
// Verificar si Freighter está disponible
console.log('freighterApi:', typeof window.freighterApi);
console.log('freighter:', typeof window.freighter);

// Intentar acceder directamente
if (window.freighterApi) {
  console.log('✅ Freighter API disponible');
} else {
  console.log('❌ Freighter API no disponible');
}
```

## 📝 Notas Importantes

- **Freighter debe tener permisos** para acceder a `localhost`
- Algunas versiones de Freighter pueden exponer la API de forma diferente
- Si acabas de instalar Freighter, **debes recargar la página** para que funcione
- El modo invitado siempre funciona si no puedes conectar la wallet

## 🆘 Si Nada Funciona

1. **Usa el modo invitado** para explorar la plataforma
2. Para la Ideatón, puedes demostrar el flujo sin wallet real
3. O prueba con otra wallet de Stellar (LOBSTR, Albedo)

---

**La solución más común es la #1: hacer clic en el ícono de Freighter y darle permisos.**

