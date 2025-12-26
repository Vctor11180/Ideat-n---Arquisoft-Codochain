# 🗺️ Mapeo Visual del Proyecto CodoChain

## 📊 Diagrama de Flujo de Usuario

```
                    ┌─────────────────┐
                    │   LOGIN PAGE    │
                    │  /shared/login  │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ SELECCIÓN PERFIL │
                    │/shared/seleccion│
                    └────┬─────────┬──┘
                         │         │
            ┌────────────┘         └────────────┐
            │                                   │
    ┌───────▼────────┐              ┌─────────▼────────┐
    │   VENDEDOR     │              │    COMPRADOR      │
    │  /vendedor     │              │   /comprador      │
    └───────┬────────┘              └─────────┬────────┘
            │                                 │
    ┌───────┴──────────────┐      ┌─────────┴──────────────┐
    │                      │      │                        │
┌───▼────┐  ┌───▼────┐  ┌──▼──┐  ┌───▼────┐  ┌───▼────┐  ┌──▼──┐
│Dashboard│  │Facturas│  │Token│  │Dashboard│  │Market │  │Inver│
│         │  │        │  │izar │  │         │  │place  │  │sion │
└─────────┘  └────────┘  └─────┘  └─────────┘  └────────┘  └─────┘
```

---

## 🏗️ Arquitectura de Componentes

```
App.tsx (Router)
│
├── ProfileProvider (Context)
│   │
│   └── Routes
│       │
│       ├── /shared/login
│       │   └── Login.tsx
│       │
│       ├── /shared/seleccion-perfil
│       │   └── SeleccionPerfil.tsx
│       │
│       ├── /vendedor/*
│       │   └── Layout
│       │       ├── Sidebar (vendedor)
│       │       ├── MobileMenu
│       │       └── Page Content
│       │           ├── Dashboard
│       │           ├── MisFacturas
│       │           ├── TokenizarFactura
│       │           ├── Billetera
│       │           └── Ayuda
│       │
│       └── /comprador/*
│           └── Layout
│               ├── Sidebar (comprador)
│               ├── MobileMenu
│               └── Page Content
│                   ├── Dashboard
│                   ├── Marketplace
│                   ├── MisInversiones
│                   ├── Billetera
│                   └── Ayuda
```

---

## 🔄 Flujo de Datos

```
┌─────────────┐
│ localStorage│
│  - profile  │
│  - wallet   │
└──────┬──────┘
       │
       ▼
┌──────────────┐
│ProfileContext│ ◄─── React Context (Estado Global)
└──────┬───────┘
       │
       ├──► useProfile() Hook
       │
       ├──► setProfile()
       │
       └──► setWalletAddress()
```

---

## 📱 Estructura de Páginas

### VENDEDOR
```
/vendedor
├── Dashboard.tsx
│   ├── Stats Cards (4)
│   ├── CTA Tokenizar
│   └── Tabla Facturas Recientes
│
├── MisFacturas.tsx
│   ├── Filtros
│   └── Lista de Facturas
│
├── TokenizarFactura.tsx
│   ├── Upload Factura
│   ├── Formulario
│   └── Proyección
│
├── Billetera.tsx
│   ├── Dirección Wallet
│   ├── Balance USDC/XLM
│   └── Transacciones
│
└── Ayuda.tsx
    └── Guía de Uso
```

### COMPRADOR
```
/comprador
├── Dashboard.tsx
│   ├── Stats Cards (4)
│   ├── CTA Marketplace
│   ├── Distribución Portafolio
│   └── Inversiones Recientes
│
├── Marketplace.tsx
│   ├── Filtros
│   ├── Grid de Facturas
│   └── Modal Inversión
│
├── MisInversiones.tsx
│   ├── Stats
│   ├── Filtros
│   └── Lista Inversiones
│
├── Billetera.tsx
│   ├── Dirección Wallet
│   ├── Balance USDC/XLM
│   └── Transacciones
│
└── Ayuda.tsx
    └── Guía de Uso
```

---

## 🎨 Sistema de Diseño

```
Tailwind Config
│
├── Colors
│   ├── primary (#2b8cee)
│   ├── fintech-green (#10B981)
│   ├── background-light/dark
│   └── text-main/sub
│
├── Typography
│   └── Inter (Google Fonts)
│
└── Components
    ├── Cards
    ├── Buttons
    ├── Forms
    └── Modals
```

---

## 🔐 Sistema de Rutas Protegidas

```
Usuario intenta acceder a /vendedor/dashboard
│
├── ¿Tiene walletAddress? ──NO──► /shared/login
│
├── ¿Tiene userProfile? ──NO──► /shared/seleccion-perfil
│
├── ¿Profile = 'vendedor'? ──NO──► /vendedor (redirección)
│
└── SÍ ──► Renderiza Dashboard
```

---

## 📦 Estructura de Archivos por Función

### 🎯 Componentes UI
```
components/
├── Layout.tsx          → Wrapper principal
├── Sidebar.tsx         → Navegación lateral
├── Header.tsx          → Barra superior
└── MobileMenu.tsx      → Menú móvil
```

### 📄 Páginas
```
pages/
├── shared/            → Sin autenticación
├── vendedor/          → Requiere profile='vendedor'
└── comprador/         → Requiere profile='comprador'
```

### 🛠️ Utilidades
```
utils/
├── format.ts          → Formateo de datos
├── storage.ts         → localStorage wrapper
└── constants.ts       → Datos mock
```

### 🎭 Estado Global
```
context/
└── ProfileContext.tsx  → React Context API
```

### 📝 Tipos
```
types/
└── index.ts           → TypeScript interfaces
```

---

## 🚀 Build Process

```
Source Code (src/)
    │
    ├── TypeScript Compilation
    │   └── tsc
    │
    ├── Vite Build
    │   ├── Bundle JS
    │   ├── Process CSS
    │   └── Optimize Assets
    │
    └── Output (dist/)
        ├── index.html
        ├── assets/
        │   ├── index-[hash].js
        │   └── index-[hash].css
        └── ...
```

---

## 🌐 Deploy en Vercel

```
GitHub Repository
    │
    ├── Push to main
    │
    ├── Vercel Webhook
    │
    ├── Build Process
    │   ├── npm install
    │   ├── npm run build
    │   └── Generate dist/
    │
    └── Deploy
        └── https://tu-proyecto.vercel.app
```

---

## 📊 Comparación: HTML vs React

| Aspecto | HTML Original | React Actual |
|---------|--------------|-------------|
| **Archivos** | 10+ HTML separados | 1 SPA con rutas |
| **Navegación** | Recarga de página | Navegación instantánea |
| **Estado** | localStorage manual | React Context |
| **Componentes** | Código duplicado | Reutilizables |
| **Type Safety** | No | TypeScript |
| **Build** | Sin build | Vite optimizado |
| **Deploy** | Manual | Automático (Vercel) |

---

## 🎯 Puntos Clave

1. **SPA (Single Page Application)**: Una sola página HTML, navegación con React Router
2. **TypeScript**: Type safety en todo el código
3. **Context API**: Estado global sin Redux
4. **Componentes Reutilizables**: Layout, Sidebar, Header
5. **Rutas Protegidas**: Verificación automática de perfil
6. **Responsive**: Funciona en móvil, tablet y desktop
7. **Dark Mode**: Tema claro/oscuro
8. **Vercel Ready**: Configurado para deploy automático

---

**¿Necesitas entender mejor alguna parte específica?** 🤔

