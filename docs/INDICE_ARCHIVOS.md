# 📋 Índice Completo de Archivos

## 📁 Archivos en `src/` (Código Principal)

### 🚀 Punto de Entrada
- **`main.tsx`** - Inicializa React y renderiza la app
- **`App.tsx`** - Define todas las rutas y protección de acceso
- **`index.css`** - Estilos globales + Tailwind CSS

---

### 📱 Páginas (`src/pages/`)

#### `shared/` - Páginas Públicas
- **`Login.tsx`** - Pantalla de login con Freighter Wallet
- **`SeleccionPerfil.tsx`** - Selección entre Vendedor/Comprador

#### `vendedor/` - Sección Vendedor
- **`Dashboard.tsx`** - Dashboard con estadísticas y facturas recientes
- **`MisFacturas.tsx`** - Lista completa de facturas tokenizadas
- **`TokenizarFactura.tsx`** - Formulario para crear nueva factura
- **`Billetera.tsx`** - Wallet con balance USDC/XLM
- **`Ayuda.tsx`** - Centro de ayuda para vendedores

#### `comprador/` - Sección Comprador
- **`Dashboard.tsx`** - Dashboard con portafolio y estadísticas
- **`Marketplace.tsx`** - Catálogo de facturas disponibles para invertir
- **`MisInversiones.tsx`** - Historial de inversiones realizadas
- **`Billetera.tsx`** - Wallet con balance USDC/XLM
- **`Ayuda.tsx`** - Centro de ayuda para inversores

---

### 🧩 Componentes (`src/components/`)

- **`Layout.tsx`** - Wrapper principal que incluye Sidebar y estructura
- **`Sidebar.tsx`** - Menú de navegación lateral (cambia según perfil)
- **`Header.tsx`** - Barra superior con título, dark mode y cambiar perfil
- **`MobileMenu.tsx`** - Botón hamburguesa y overlay para móvil

---

### 🎭 Context (`src/context/`)

- **`ProfileContext.tsx`** - React Context que maneja:
  - Perfil actual (vendedor/comprador)
  - Dirección del wallet
  - Funciones para actualizar estado

---

### 🛠️ Utilidades (`src/utils/`)

- **`format.ts`** - Funciones de formateo:
  - `formatCurrency()` - Formatea números a USD
  - `formatDate()` - Formatea fechas en español
  - `daysUntil()` - Calcula días hasta vencimiento
  - `getShortAddress()` - Acorta direcciones Stellar
  - `generateId()` - Genera IDs únicos
  - `calculateROI()` - Calcula retorno de inversión

- **`storage.ts`** - Wrapper de localStorage:
  - `getProfile()` / `setProfile()` - Maneja perfil
  - `getWalletAddress()` / `setWalletAddress()` - Maneja wallet
  - `isGuestMode()` / `setGuestMode()` - Modo invitado
  - `clear()` - Limpia todo

- **`constants.ts`** - Datos mock:
  - `MOCK_INVOICES` - Array de facturas de ejemplo

---

### 📝 Tipos (`src/types/`)

- **`index.ts`** - Definiciones TypeScript:
  - `UserProfile` - Tipo: 'vendedor' | 'comprador' | null
  - `Invoice` - Interface para facturas
  - `Investment` - Interface para inversiones
  - `WalletData` - Interface para datos de wallet
  - `UserStats` - Interface para estadísticas

---

## ⚙️ Archivos de Configuración (Raíz)

### Build y Desarrollo
- **`package.json`** - Dependencias y scripts npm
- **`vite.config.ts`** - Configuración de Vite (build tool)
- **`tsconfig.json`** - Configuración TypeScript
- **`tsconfig.node.json`** - Config TypeScript para Node

### Estilos
- **`tailwind.config.js`** - Configuración Tailwind CSS
- **`postcss.config.js`** - Configuración PostCSS

### Deploy
- **`vercel.json`** - Configuración para Vercel
- **`.gitignore`** - Archivos a ignorar en Git

### Entry Point
- **`index.html`** - HTML principal (Vite lo usa como template)

---

## 📚 Documentación

- **`README_REACT.md`** - Documentación técnica completa
- **`INSTRUCCIONES_DEPLOY.md`** - Guía paso a paso para deploy
- **`ESTRUCTURA_PROYECTO.md`** - Explicación detallada de estructura
- **`MAPEO_VISUAL.md`** - Diagramas y flujos visuales
- **`GUIA_ESTRUCTURA.md`** - Guía simplificada de estructura
- **`INDICE_ARCHIVOS.md`** - Este archivo

---

## 🗂️ Archivos Antiguos (No se usan)

### HTML Antiguo
- **`_old/`** - HTML original (referencia)
- **`shared/`** - HTML antiguo (login, selección)
- **`vendedor/`** - HTML antiguo (páginas vendedor)
- **`comprador/`** - HTML antiguo (páginas comprador)

### Assets Antiguos
- **`assets/css/styles.css`** - CSS antiguo (opcional mantener)
- **`assets/js/`** - JavaScript antiguo (opcional mantener)

---

## 📊 Resumen por Tipo

### TypeScript/React (22 archivos)
- 2 archivos raíz (main.tsx, App.tsx)
- 4 componentes
- 1 context
- 3 utils
- 1 types
- 11 páginas

### Configuración (8 archivos)
- package.json
- vite.config.ts
- tsconfig.json (x2)
- tailwind.config.js
- postcss.config.js
- vercel.json
- .gitignore

### Documentación (6 archivos)
- README_REACT.md
- INSTRUCCIONES_DEPLOY.md
- ESTRUCTURA_PROYECTO.md
- MAPEO_VISUAL.md
- GUIA_ESTRUCTURA.md
- INDICE_ARCHIVOS.md

---

## 🎯 Archivos Más Importantes

### Para Empezar
1. **`src/main.tsx`** - Punto de entrada
2. **`src/App.tsx`** - Rutas principales
3. **`package.json`** - Dependencias

### Para Entender la Estructura
1. **`src/pages/`** - Todas las páginas
2. **`src/components/`** - Componentes reutilizables
3. **`src/context/ProfileContext.tsx`** - Estado global

### Para Modificar Funcionalidad
1. **`src/utils/`** - Funciones auxiliares
2. **`src/types/`** - Tipos TypeScript
3. **`src/pages/`** - Lógica de cada página

---

## 🔍 Búsqueda Rápida

### ¿Dónde está el login?
→ `src/pages/shared/Login.tsx`

### ¿Dónde está el dashboard del vendedor?
→ `src/pages/vendedor/Dashboard.tsx`

### ¿Dónde está el marketplace?
→ `src/pages/comprador/Marketplace.tsx`

### ¿Dónde se maneja el estado global?
→ `src/context/ProfileContext.tsx`

### ¿Dónde están las rutas?
→ `src/App.tsx`

### ¿Dónde están los tipos TypeScript?
→ `src/types/index.ts`

### ¿Dónde están las funciones de formateo?
→ `src/utils/format.ts`

### ¿Dónde está el sidebar?
→ `src/components/Sidebar.tsx`

---

## 📈 Estadísticas

- **Total archivos React/TypeScript**: 22
- **Total páginas**: 11
- **Total componentes**: 4
- **Total utilidades**: 3
- **Total tipos**: 1
- **Total contextos**: 1

---

**¿Necesitas encontrar algo específico?** 🔍

