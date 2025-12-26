# Guía de Ejecución Local - CodoChain

## 🚀 Pasos para Ejecutar

### 1. Verificar que estás en la carpeta correcta
```bash
cd D:\PROYECTOS\CodoChain
```

### 2. Instalar dependencias (si no lo has hecho)
```bash
npm install
```

### 3. Ejecutar el servidor de desarrollo
```bash
npm run dev
```

### 4. Abrir en el navegador
El servidor te mostrará una URL como:
- `http://localhost:3000` (si el puerto 3000 está libre)
- `http://localhost:3001` (si el 3000 está ocupado)
- O cualquier otro puerto disponible

**IMPORTANTE**: Copia y pega la URL exacta que aparece en la terminal.

## 🔍 Solución de Problemas

### Problema: "No me carga la página"

#### 1. Verificar que el servidor está corriendo
- Debe aparecer en la terminal: `VITE v5.x.x ready`
- Debe mostrar una URL local

#### 2. Verificar la URL correcta
- No uses `localhost:3000` si el servidor dice `localhost:3001`
- Usa exactamente la URL que aparece en la terminal

#### 3. Abrir la consola del navegador
- Presiona `F12` en el navegador
- Ve a la pestaña "Console"
- Revisa si hay errores en rojo

#### 4. Verificar errores comunes

**Error: "Cannot find module"**
```bash
# Eliminar node_modules y reinstalar
rm -rf node_modules
npm install
```

**Error: "Port already in use"**
- El servidor automáticamente usa otro puerto
- Usa la URL que aparece en la terminal

**Error: "Failed to fetch" o errores de red**
- Verifica tu conexión a internet
- Algunos servicios de Stellar requieren conexión

#### 5. Limpiar y reiniciar
```bash
# Detener todos los procesos de Node
# En Windows PowerShell:
Get-Process -Name node | Stop-Process -Force

# Luego reiniciar
npm run dev
```

## 📋 Checklist de Verificación

- [ ] Estás en la carpeta `D:\PROYECTOS\CodoChain`
- [ ] Has ejecutado `npm install`
- [ ] Has ejecutado `npm run dev`
- [ ] El servidor muestra "VITE ready"
- [ ] Estás usando la URL exacta que aparece en la terminal
- [ ] Has abierto la consola del navegador (F12) para ver errores

## 🌐 URLs Comunes

- Desarrollo: `http://localhost:3000` o `http://localhost:3001`
- Si cambia el puerto, Vite te lo indicará

## 💡 Tips

1. **Mantén la terminal abierta**: El servidor debe seguir corriendo
2. **No cierres la terminal**: Si la cierras, el servidor se detiene
3. **Hot Reload**: Los cambios se reflejan automáticamente
4. **Consola del navegador**: Siempre revisa errores ahí primero

## 🆘 Si Nada Funciona

1. Cierra todas las terminales
2. Cierra el navegador completamente
3. Elimina `node_modules` y `package-lock.json`:
   ```bash
   Remove-Item -Recurse -Force node_modules
   Remove-Item -Force package-lock.json
   ```
4. Reinstala:
   ```bash
   npm install
   ```
5. Ejecuta de nuevo:
   ```bash
   npm run dev
   ```

