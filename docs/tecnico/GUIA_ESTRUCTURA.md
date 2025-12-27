# 📚 Guía Completa de la Estructura del Proyecto

## 🎯 ¿Qué es este proyecto?

**CodoChain** es un marketplace de factoring tokenizado construido con **React + TypeScript + Vite** que permite:
- **Vendedores (PyMEs)**: Tokenizar facturas y obtener liquidez inmediata
- **Compradores (Inversores)**: Invertir en facturas tokenizadas y generar rendimientos

---

## 📂 Estructura Visual Simplificada

```
CodoChain/
│
├── 🎨 src/                    ← TODO EL CÓDIGO REACT AQUÍ
│   │
│   ├── 📱 pages/              ← PÁGINAS DE LA APP
│   │   ├── shared/            ← Login y Selección (sin login)
│   │   ├── vendedor/          ← Todo lo del vendedor
│   │   └── comprador/         ← Todo lo del comprador
│   │
│   ├── 🧩 components/          ← COMPONENTES REUTILIZABLES
│   │   ├── Layout.tsx         ← Wrapper con Sidebar
│   │   ├── Sidebar.tsx        ← Menú lateral
│   │   ├── Header.tsx         ← Barra superior
│   │   └── MobileMenu.tsx     ← Menú móvil
│   │
│   ├── 🎭 context/            ← ESTADO GLOBAL
│   │   └── ProfileContext.tsx ← Maneja perfil y wallet
│   │
│   ├── 🛠️ utils/              ← FUNCIONES ÚTILES
│   │   ├── format.ts          ← Formatear dinero, fechas
│   │   ├── storage.ts         ← localStorage
│   │   └── constants.ts       ← Datos de ejemplo
│   │
│   ├── 📝 types/               ← TIPOS TYPESCRIPT
│   │   └── index.ts           ← Interfaces
│   │
│   ├── App.tsx                 ← RUTAS PRINCIPALES
│   ├── main.tsx                ← PUNTO DE ENTRADA
│   └── index.css              ← ESTILOS GLOBALES
│
├── 📦 Archivos de Configuración
│   ├── package.json           ← Dependencias
│   ├── vite.config.ts         ← Config Vite
│   ├── tsconfig.json          ← Config TypeScript
│   ├── tailwind.config.js     ← Config Tailwind
│   └── vercel.json            ← Config Vercel
│
└── 📄 Documentación
    ├── README_REACT.md
    ├── ESTRUCTURA_PROYECTO.md
    └── INSTRUCCIONES_DEPLOY.md
```

---

## 🔍 Explicación Detallada de Cada Carpeta

### 📱 `src/pages/` - Las Páginas de la Aplicación

#### `shared/` - Páginas Públicas
- **Login.tsx**: Primera pantalla, conecta wallet Stellar
- **SeleccionPerfil.tsx**: Elige si eres Vendedor o Comprador

#### `vendedor/` - Sección del Vendedor
- **Dashboard.tsx**: Estadísticas y resumen
- **MisFacturas.tsx**: Lista de todas las facturas
- **TokenizarFactura.tsx**: Formulario para crear nueva factura
- **Billetera.tsx**: Ver balance USDC/XLM
- **Ayuda.tsx**: Guía de ayuda

#### `comprador/` - Sección del Comprador
- **Dashboard.tsx**: Portafolio y estadísticas
- **Marketplace.tsx**: Catálogo de facturas para invertir
- **MisInversiones.tsx**: Historial de inversiones
- **Billetera.tsx**: Ver balance USDC/XLM
- **Ayuda.tsx**: Guía de ayuda

---

### 🧩 `src/components/` - Componentes Reutilizables

#### `Layout.tsx`
```tsx
// Wrapper que envuelve todas las páginas
<Layout profile="vendedor" currentPage="/vendedor">
  {/* Contenido de la página */}
</Layout>
```
- Incluye Sidebar, MobileMenu y estructura base

#### `Sidebar.tsx`
- Menú de navegación lateral
- Cambia según el perfil (vendedor/comprador)
- Muestra badge del perfil activo
- Botón de cerrar sesión

#### `Header.tsx`
- Barra superior con título
- Botón dark mode
- Botón "Cambiar Perfil"

#### `MobileMenu.tsx`
- Botón hamburguesa para móvil
- Overlay oscuro
- Controla apertura/cierre del sidebar

---

### 🎭 `src/context/` - Estado Global

#### `ProfileContext.tsx`
```tsx
// Proporciona estado global a toda la app
const { profile, setProfile, walletAddress, setWalletAddress } = useProfile();
```

**¿Qué hace?**
- Guarda el perfil actual (vendedor/comprador)
- Guarda la dirección del wallet
- Sincroniza con localStorage
- Disponible en toda la app sin props

---

### 🛠️ `src/utils/` - Funciones Útiles

#### `format.ts`
```tsx
formatCurrency(1000)        // "$1,000.00"
formatDate("2024-12-25")   // "25 de diciembre de 2024"
daysUntil("2025-01-01")    // 7
```

#### `storage.ts`
```tsx
Storage.getProfile()        // "vendedor" | "comprador" | null
Storage.setProfile("vendedor")
Storage.getWalletAddress()  // "GABC..."
Storage.clear()             // Limpia todo
```

#### `constants.ts`
- `MOCK_INVOICES`: Facturas de ejemplo para desarrollo
- Datos mock para probar sin backend

---

### 📝 `src/types/` - Tipos TypeScript

#### `index.ts`
```tsx
interface Invoice {
  id: string;
  company: string;
  amount: number;
  discount: number;
  // ...
}
```

**¿Por qué?**
- Type safety: detecta errores antes de ejecutar
- Autocompletado en el editor
- Documentación del código

---

## 🔄 Flujo de Navegación

```
1. Usuario entra → /shared/login
   ↓
2. Conecta wallet → Guarda walletAddress
   ↓
3. Selecciona perfil → /shared/seleccion-perfil
   ↓
4. Elige "Vendedor" o "Comprador" → Guarda userProfile
   ↓
5. Redirección automática:
   - Vendedor → /vendedor (Dashboard)
   - Comprador → /comprador (Dashboard)
   ↓
6. Navegación dentro de su sección:
   - Vendedor: Dashboard, Facturas, Tokenizar, Billetera, Ayuda
   - Comprador: Dashboard, Marketplace, Inversiones, Billetera, Ayuda
```

---

## 🎨 Sistema de Diseño

### Colores (Tailwind)
- **Primary**: `#2b8cee` (Azul principal)
- **Fintech Green**: `#10B981` (Verde éxito)
- **Background Light**: `#f6f7f8`
- **Background Dark**: `#101922`

### Fuentes
- **Inter** (Google Fonts) - Carga asíncrona para evitar FOUT

### Componentes
- Cards con bordes redondeados
- Botones con gradientes
- Modales con backdrop blur
- Tablas responsive

---

## 🔐 Sistema de Autenticación

### Almacenamiento
```javascript
localStorage.setItem('walletAddress', 'GABC...')
localStorage.setItem('userProfile', 'vendedor')
localStorage.setItem('guestMode', 'true')
```

### Protección de Rutas
```tsx
<ProtectedRoute requiredProfile="vendedor">
  <VendedorDashboard />
</ProtectedRoute>
```

**¿Qué hace?**
- Verifica que tenga wallet
- Verifica que tenga perfil
- Verifica que el perfil coincida
- Redirecciona si no cumple

---

## 📦 Build y Deploy

### Desarrollo
```bash
npm run dev  # Servidor en localhost:3000
```

### Producción
```bash
npm run build  # Genera carpeta dist/
```

### Deploy
1. Push a GitHub
2. Vercel detecta cambios
3. Build automático
4. Deploy automático

---

## 🗂️ Archivos Antiguos (Se pueden eliminar)

```
html-prototype/    ← TODOS los archivos HTML antiguos están aquí
├── vendedor/      ← HTML antiguo vendedor
├── comprador/     ← HTML antiguo comprador
├── shared/        ← HTML antiguo compartido
├── assets/        ← JS/CSS antiguo
└── _old/          ← Versiones muy antiguas
```

**Nota**: Todos los archivos HTML del prototipo anterior están organizados en `html-prototype/`. Puedes eliminarla si no la necesitas. Ver `html-prototype/README.md` para más detalles.

---

## 🎯 Preguntas Frecuentes

### ¿Dónde está el código principal?
→ En `src/`

### ¿Dónde están las páginas?
→ En `src/pages/`

### ¿Dónde están los componentes reutilizables?
→ En `src/components/`

### ¿Cómo funciona el estado global?
→ Con `ProfileContext` en `src/context/`

### ¿Dónde se guardan los datos?
→ En `localStorage` (manejado por `utils/storage.ts`)

### ¿Cómo se protegen las rutas?
→ Con `ProtectedRoute` en `App.tsx`

### ¿Dónde están los estilos?
→ En `src/index.css` y clases Tailwind

---

## 📊 Resumen Visual

```
┌─────────────────────────────────────┐
│         index.html                  │ ← Entry point
│         (Vite)                      │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│         main.tsx                    │ ← Inicializa React
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│         App.tsx                     │ ← Define rutas
│         (React Router)              │
└──────────────┬──────────────────────┘
               │
       ┌───────┴───────┐
       │               │
       ▼               ▼
┌──────────┐    ┌──────────┐
│  Login   │    │  Layout  │
│  (shared)│    │ (wrapper) │
└──────────┘    └─────┬─────┘
                     │
          ┌──────────┴──────────┐
          │                     │
          ▼                     ▼
    ┌──────────┐          ┌──────────┐
    │ Vendedor │          │ Comprador│
    │  Pages   │          │  Pages   │
    └──────────┘          └──────────┘
```

---

## ✅ Checklist de Entendimiento

- [ ] Entiendo que `src/` contiene todo el código React
- [ ] Entiendo que `pages/` tiene las páginas por rol
- [ ] Entiendo que `components/` tiene código reutilizable
- [ ] Entiendo que `context/` maneja el estado global
- [ ] Entiendo que `utils/` tiene funciones auxiliares
- [ ] Entiendo el flujo: Login → Selección → Dashboard
- [ ] Entiendo que las rutas están protegidas por perfil

---

**¿Tienes alguna pregunta sobre la estructura?** 🤔

