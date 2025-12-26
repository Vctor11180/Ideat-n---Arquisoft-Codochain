# 📁 Estructura del Proyecto CodoChain

## 🎯 Visión General

Este proyecto es un **Marketplace de Factoring Tokenizado** construido con **React + Vite + TypeScript** para deploy en **Vercel**.

---

## 📂 Estructura de Carpetas

```
CodoChain/
│
├── 📁 src/                          # Código fuente principal
│   │
│   ├── 📁 components/               # Componentes reutilizables
│   │   ├── Layout.tsx               # Layout principal con Sidebar
│   │   ├── Sidebar.tsx              # Menú lateral (navegación)
│   │   ├── Header.tsx               # Barra superior (título, dark mode)
│   │   └── MobileMenu.tsx           # Menú hamburguesa para móvil
│   │
│   ├── 📁 pages/                    # Páginas de la aplicación
│   │   │
│   │   ├── 📁 shared/               # Páginas compartidas (sin autenticación)
│   │   │   ├── Login.tsx            # Login con Freighter Wallet
│   │   │   └── SeleccionPerfil.tsx  # Selección Vendedor/Comprador
│   │   │
│   │   ├── 📁 vendedor/             # Sección para VENDEDORES (PyMEs)
│   │   │   ├── Dashboard.tsx       # Dashboard principal con estadísticas
│   │   │   ├── MisFacturas.tsx      # Lista de facturas tokenizadas
│   │   │   ├── TokenizarFactura.tsx # Formulario para tokenizar facturas
│   │   │   ├── Billetera.tsx        # Wallet con USDC/XLM balance
│   │   │   └── Ayuda.tsx            # Centro de ayuda para vendedores
│   │   │
│   │   └── 📁 comprador/            # Sección para COMPRADORES (Inversores)
│   │       ├── Dashboard.tsx        # Dashboard con portafolio
│   │       ├── Marketplace.tsx     # Catálogo de facturas para invertir
│   │       ├── MisInversiones.tsx   # Historial de inversiones
│   │       ├── Billetera.tsx       # Wallet con USDC/XLM balance
│   │       └── Ayuda.tsx            # Centro de ayuda para inversores
│   │
│   ├── 📁 context/                  # React Context (estado global)
│   │   └── ProfileContext.tsx       # Maneja perfil (vendedor/comprador) y wallet
│   │
│   ├── 📁 utils/                     # Utilidades y helpers
│   │   ├── format.ts                # Formateo: currency, dates, etc.
│   │   ├── storage.ts                # localStorage wrapper
│   │   └── constants.ts             # Datos mock (facturas de ejemplo)
│   │
│   ├── 📁 types/                     # TypeScript type definitions
│   │   └── index.ts                 # Interfaces: Invoice, Investment, etc.
│   │
│   ├── 📁 hooks/                     # Custom React Hooks (futuro)
│   │
│   ├── App.tsx                       # Componente raíz con rutas
│   ├── main.tsx                      # Punto de entrada de la app
│   └── index.css                     # Estilos globales + Tailwind
│
├── 📁 assets/                        # Assets estáticos (del HTML anterior)
│   ├── css/
│   └── js/
│
├── 📁 html-prototype/                # PROTOTIPO HTML ANTERIOR (solo referencia)
│   ├── vendedor/                     # HTML antiguo vendedor
│   ├── comprador/                    # HTML antiguo comprador
│   ├── shared/                       # HTML antiguo compartido
│   ├── assets/                       # Assets antiguos (JS/CSS)
│   ├── _old/                         # Versiones muy antiguas
│   └── README.md                     # Explicación del contenido
│
├── 📄 package.json                   # Dependencias y scripts
├── 📄 vite.config.ts                  # Configuración de Vite
├── 📄 tsconfig.json                   # Configuración TypeScript
├── 📄 tailwind.config.js              # Configuración Tailwind CSS
├── 📄 vercel.json                     # Configuración para Vercel
├── 📄 index.html                      # HTML principal (entry point)
│
└── 📄 README_REACT.md                # Documentación técnica
└── 📄 INSTRUCCIONES_DEPLOY.md        # Guía de deploy
└── 📄 ESTRUCTURA_PROYECTO.md         # Este archivo
```

---

## 🔄 Flujo de la Aplicación

### 1. **Entrada** (`/shared/login`)
- Usuario conecta Freighter Wallet o entra como invitado
- Se guarda `walletAddress` en localStorage

### 2. **Selección de Perfil** (`/shared/seleccion-perfil`)
- Usuario elige: **Vendedor** o **Comprador**
- Se guarda `userProfile` en localStorage
- Redirección automática al dashboard correspondiente

### 3. **Rutas Protegidas**
- **Vendedor** solo puede acceder a `/vendedor/*`
- **Comprador** solo puede acceder a `/comprador/*`
- Si intenta acceder a otra sección, redirección automática

### 4. **Dashboards**
- **Vendedor**: Estadísticas de facturas, liquidez obtenida
- **Comprador**: Portafolio de inversiones, rendimientos

---

## 🎨 Componentes Principales

### `Layout.tsx`
- Wrapper principal que incluye:
  - `Sidebar` (navegación lateral)
  - `MobileMenu` (botón hamburguesa)
  - `main` (contenido de la página)

### `Sidebar.tsx`
- Menú de navegación según perfil
- Badge de perfil activo (VENDEDOR/INVERSOR)
- Botón de cerrar sesión

### `Header.tsx`
- Título y subtítulo de la página
- Botón dark mode
- Botón "Cambiar Perfil"

### `ProfileContext.tsx`
- Estado global del perfil y wallet
- Sincronización con localStorage
- Funciones: `setProfile()`, `setWalletAddress()`

---

## 📱 Páginas por Rol

### 👔 VENDEDOR (PyME)
1. **Dashboard** - Estadísticas y facturas recientes
2. **Mis Facturas** - Lista completa de facturas tokenizadas
3. **Tokenizar Factura** - Formulario para crear nueva factura
4. **Billetera** - Balance USDC/XLM recibido
5. **Ayuda** - Guía de uso para vendedores

### 💰 COMPRADOR (Inversor)
1. **Dashboard** - Portafolio y estadísticas
2. **Marketplace** - Catálogo de facturas disponibles
3. **Mis Inversiones** - Historial de inversiones
4. **Billetera** - Balance USDC/XLM para invertir
5. **Ayuda** - Guía de uso para inversores

---

## 🔐 Sistema de Autenticación

### Almacenamiento Local
- `walletAddress`: Dirección Stellar o "GUEST_MODE"
- `userProfile`: "vendedor" | "comprador" | null
- `guestMode`: "true" | "false"

### Protección de Rutas
- `ProtectedRoute` component verifica el perfil
- Redirección automática si no coincide
- Sin perfil → `/shared/seleccion-perfil`
- Sin wallet → `/shared/login`

---

## 🛠️ Utilidades

### `format.ts`
- `formatCurrency()` - Formatea números a USD
- `formatDate()` - Formatea fechas en español
- `daysUntil()` - Calcula días hasta vencimiento
- `getShortAddress()` - Acorta direcciones Stellar

### `storage.ts`
- `Storage.getProfile()` - Obtiene perfil actual
- `Storage.setProfile()` - Guarda perfil
- `Storage.getWalletAddress()` - Obtiene wallet
- `Storage.clear()` - Limpia todo

### `constants.ts`
- `MOCK_INVOICES` - Facturas de ejemplo para desarrollo

---

## 🎯 Tipos TypeScript

### `Invoice`
- Factura tokenizada en el marketplace
- Campos: id, company, amount, discount, dueDate, rating, etc.

### `Investment`
- Inversión realizada por un comprador
- Campos: id, invoiceId, amount, roi, profit, status, etc.

### `UserProfile`
- Tipo: `'vendedor' | 'comprador' | null`

---

## 🚀 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo (localhost:3000)
npm run build    # Build para producción
npm run preview  # Preview del build
npm run lint     # Linter (ESLint)
```

---

## 📦 Dependencias Principales

### Producción
- `react` + `react-dom` - Framework UI
- `react-router-dom` - Navegación SPA
- `@supabase/supabase-js` - (Opcional) Backend

### Desarrollo
- `vite` - Build tool
- `typescript` - Type safety
- `tailwindcss` - Estilos
- `eslint` - Linter

---

## 🔄 Migración desde HTML

### ✅ Completado
- Todas las páginas HTML migradas a React
- Funcionalidad completa preservada
- Responsive design mantenido
- Dark mode implementado

### 📁 Archivos Antiguos
- `html-prototype/` - **TODOS** los archivos HTML antiguos están aquí
  - `vendedor/` - HTML antiguo vendedor
  - `comprador/` - HTML antiguo comprador
  - `shared/` - HTML antiguo compartido
  - `assets/` - Assets antiguos
  - `_old/` - Versiones muy antiguas
  - `README.md` - Explicación del contenido

---

## 🎨 Estilos

### Tailwind CSS
- Configuración en `tailwind.config.js`
- Colores personalizados: primary, fintech-green, etc.
- Dark mode con clase `.dark`

### CSS Global
- `src/index.css` - Estilos base + Tailwind directives
- Scrollbar personalizado
- Transiciones suaves

---

## 🌐 Deploy

### Vercel
- Configuración en `vercel.json`
- Deploy automático desde GitHub
- Preview deployments para PRs

### Build Output
- Carpeta `dist/` contiene archivos optimizados
- SPA routing configurado
- Assets con cache headers

---

## 📝 Próximos Pasos

1. **Conectar Stellar SDK** - Transacciones reales
2. **Integrar Freighter** - Wallet connection real
3. **Supabase (Opcional)** - Metadata y historial
4. **Smart Contracts** - Contratos Soroban en Rust

---

**¿Necesitas más detalles sobre alguna sección específica?** 🤔
