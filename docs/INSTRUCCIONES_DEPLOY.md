# 🚀 Instrucciones Rápidas para Deploy en Vercel

## Paso 1: Instalar Dependencias

```bash
npm install
```

## Paso 2: Probar Localmente

```bash
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

## Paso 3: Subir a GitHub

```bash
# Si no tienes git inicializado
git init
git add .
git commit -m "CodoChain React App"

# Conecta con tu repositorio
git remote add origin https://github.com/TU-USUARIO/codochain.git
git branch -M main
git push -u origin main
```

## Paso 4: Deploy en Vercel

### Opción A: Desde el Dashboard (Más Fácil)

1. Ve a [vercel.com](https://vercel.com) y crea una cuenta (o inicia sesión)
2. Click en **"New Project"**
3. Conecta tu cuenta de GitHub
4. Selecciona el repositorio `codochain`
5. Vercel detectará automáticamente:
   - Framework: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click en **"Deploy"**
7. ¡Listo! Tu app estará en `https://tu-proyecto.vercel.app`

### Opción B: Desde CLI

```bash
# Instalar Vercel CLI globalmente
npm i -g vercel

# Login
vercel login

# Deploy (primera vez)
vercel

# Deploy a producción
vercel --prod
```

## ✅ Verificación

Después del deploy, verifica que:
- ✅ La app carga correctamente
- ✅ El login funciona
- ✅ La selección de perfil funciona
- ✅ Los dashboards se muestran
- ✅ El menú móvil funciona

## 🔧 Configuración Adicional (Opcional)

### Variables de Entorno

Si quieres usar Supabase más adelante, agrega en Vercel:
- Settings → Environment Variables
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

### Dominio Personalizado

1. Ve a Settings → Domains
2. Agrega tu dominio personalizado
3. Sigue las instrucciones de DNS

## 📝 Notas Importantes

- **Build automático**: Cada push a `main` hace deploy automático
- **Preview deployments**: Cada PR crea un preview URL
- **Rollback**: Puedes volver a versiones anteriores desde el dashboard

## 🆘 Problemas Comunes

### Error: "Build failed"
- Verifica que `package.json` tenga todos los scripts
- Revisa los logs en Vercel

### Error: "Module not found"
- Asegúrate de que todas las dependencias estén en `package.json`
- Ejecuta `npm install` localmente para verificar

### La app no carga
- Verifica que `vercel.json` tenga la configuración correcta
- Revisa que las rutas estén bien configuradas en `App.tsx`

---

**¡Tu app está lista para producción!** 🎉

