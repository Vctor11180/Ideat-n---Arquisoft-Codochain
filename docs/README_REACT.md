# CodoChain - React + Vite + TypeScript

## 🚀 Stack Tecnológico

- **React 18** - Framework frontend
- **Vite** - Build tool ultra-rápido
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilos utility-first
- **React Router** - Navegación SPA
- **Vercel** - Deploy automático

## 📦 Instalación

### 1. Instalar dependencias

```bash
npm install
```

### 2. Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

### 3. Build para producción

```bash
npm run build
```

Los archivos optimizados estarán en la carpeta `dist/`

## 🌐 Deploy en Vercel

### Opción 1: Desde GitHub (Recomendado)

1. **Sube tu código a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tu-usuario/codochain.git
   git push -u origin main
   ```

2. **Conecta con Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Click en "New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente Vite
   - Click en "Deploy"

3. **¡Listo!** Tu app estará en `https://tu-proyecto.vercel.app`

### Opción 2: Desde CLI

```bash
# Instalar Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy a producción
vercel --prod
```

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Layout.tsx
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   └── MobileMenu.tsx
├── pages/              # Páginas de la aplicación
│   ├── shared/        # Login, Selección Perfil
│   ├── vendedor/       # Dashboard, Mis Facturas, Tokenizar, etc.
│   └── comprador/      # Dashboard, Marketplace, Mis Inversiones, etc.
├── context/            # React Context (ProfileContext)
├── utils/              # Utilidades (formato, storage, constants)
├── types/              # TypeScript types
└── hooks/              # Custom hooks (futuro)
```

## 🎯 Características

✅ **SPA (Single Page Application)** - Navegación sin recargar  
✅ **TypeScript** - Type safety completo  
✅ **Responsive** - Funciona en móvil, tablet y desktop  
✅ **Dark Mode** - Tema oscuro/claro  
✅ **Menú Móvil** - Sidebar deslizable en móvil  
✅ **Rutas Protegidas** - Verificación de perfil automática  
✅ **Context API** - Estado global del perfil  

## 🔧 Configuración Adicional

### Variables de Entorno (Opcional - para Supabase)

Crea un archivo `.env.local`:

```env
VITE_SUPABASE_URL=tu_url_supabase
VITE_SUPABASE_ANON_KEY=tu_key_supabase
```

### Integración con Supabase (Opcional)

Si quieres usar Supabase para metadata:

```bash
npm install @supabase/supabase-js
```

Ya está incluido en `package.json` pero comentado en el código.

## 📝 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run preview` - Preview del build
- `npm run lint` - Linter (ESLint)

## 🎨 Personalización

### Colores

Edita `tailwind.config.js` para cambiar los colores del tema.

### Fuentes

Las fuentes se cargan desde Google Fonts. Puedes cambiarlas en `index.html`.

## 🚀 Próximos Pasos

1. **Conectar con Stellar:**
   - Integrar Stellar SDK
   - Conectar con Freighter Wallet
   - Implementar transacciones reales

2. **Backend (Opcional):**
   - Supabase para metadata
   - API REST para validaciones
   - Base de datos para historial

3. **Smart Contracts:**
   - Desarrollar contratos Soroban en Rust
   - Integrar con frontend

## 📞 Soporte

Para problemas o preguntas, abre un issue en GitHub.

---

**¡Listo para deploy en Vercel!** 🎉

