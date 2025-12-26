# 📁 HTML Prototype - Diseño Anterior

## ⚠️ IMPORTANTE

Esta carpeta contiene el **prototipo HTML original** del proyecto CodoChain.

**Estos archivos ya NO se usan** en la versión actual del proyecto.

---

## 📂 Contenido

### `vendedor/` - Páginas HTML del vendedor (antiguas)
- `index.html` - Dashboard vendedor
- `mis-facturas.html` - Lista de facturas
- `tokenizar-factura.html` - Formulario tokenizar
- `billetera.html` - Wallet vendedor
- `ayuda.html` - Ayuda vendedor

### `comprador/` - Páginas HTML del comprador (antiguas)
- `index.html` - Dashboard comprador
- `marketplace.html` - Marketplace de facturas
- `mis-inversiones.html` - Inversiones
- `billetera.html` - Wallet comprador
- `ayuda.html` - Ayuda comprador

### `shared/` - Páginas HTML compartidas (antiguas)
- `login.html` - Login
- `seleccion-perfil.html` - Selección de perfil
- `ayuda.html` - Ayuda general
- `billetera.html` - Wallet general

### `assets/` - Assets estáticos (antiguos)
- `css/styles.css` - Estilos antiguos
- `js/` - Scripts JavaScript antiguos

### `_old/` - Archivos HTML muy antiguos
- Versiones anteriores del diseño

---

## 🎯 Estado Actual del Proyecto

El proyecto actual está en **React + TypeScript + Vite**:

- ✅ Código principal: `src/`
- ✅ Páginas React: `src/pages/`
- ✅ Componentes: `src/components/`
- ✅ Configuración: `package.json`, `vite.config.ts`, etc.

---

## 🔄 Migración Completada

Todas las funcionalidades de estos archivos HTML han sido migradas a React:

| HTML Antiguo | React Actual |
|--------------|--------------|
| `vendedor/index.html` | `src/pages/vendedor/Dashboard.tsx` |
| `vendedor/mis-facturas.html` | `src/pages/vendedor/MisFacturas.tsx` |
| `vendedor/tokenizar-factura.html` | `src/pages/vendedor/TokenizarFactura.tsx` |
| `comprador/index.html` | `src/pages/comprador/Dashboard.tsx` |
| `comprador/marketplace.html` | `src/pages/comprador/Marketplace.tsx` |
| `shared/login.html` | `src/pages/shared/Login.tsx` |
| `shared/seleccion-perfil.html` | `src/pages/shared/SeleccionPerfil.tsx` |

---

## 🗑️ ¿Puedo Eliminar Esta Carpeta?

**Sí, puedes eliminarla** si:
- ✅ Ya no necesitas referencia al diseño anterior
- ✅ El proyecto React está funcionando correctamente
- ✅ No necesitas comparar con el diseño antiguo

**Manténla si:**
- ⚠️ Quieres referencia del diseño anterior
- ⚠️ Necesitas comparar funcionalidades
- ⚠️ Quieres extraer algún estilo o lógica específica

---

## 📝 Notas

- Estos archivos son **solo para referencia**
- No se ejecutan en el proyecto actual
- El proyecto actual usa React Router (SPA)
- Los estilos ahora están en Tailwind CSS
- La lógica está en TypeScript

---

**Última actualización**: Diciembre 2024

