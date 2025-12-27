# 📁 Estructura Actual del Proyecto CodoChain

## ✅ Estructura Limpia y Organizada

```
CodoChain/
│
├── 📁 src/                    ← CÓDIGO PRINCIPAL (React + TypeScript)
│   ├── pages/                 ← Páginas de la aplicación
│   ├── components/            ← Componentes reutilizables
│   ├── context/               ← Estado global
│   ├── utils/                 ← Funciones auxiliares
│   ├── types/                 ← Tipos TypeScript
│   ├── App.tsx                ← Rutas principales
│   └── main.tsx               ← Punto de entrada
│
├── 📁 html-prototype/         ← PROTOTIPO HTML ANTERIOR (solo referencia)
│   ├── vendedor/              ← HTML antiguo vendedor
│   ├── comprador/             ← HTML antiguo comprador
│   ├── shared/                ← HTML antiguo compartido
│   ├── assets/                ← Assets antiguos
│   ├── _old/                  ← Versiones muy antiguas
│   └── README.md              ← Explicación del contenido
│
├── ⚙️ Configuración
│   ├── package.json           ← Dependencias
│   ├── vite.config.ts         ← Config Vite
│   ├── tsconfig.json          ← Config TypeScript
│   ├── tailwind.config.js     ← Config Tailwind
│   └── vercel.json            ← Config Vercel
│
├── 📄 Archivos Raíz
│   ├── index.html             ← Entry point (Vite)
│   └── index_redirect.html    ← Redirect antiguo
│
└── 📚 Documentación
    ├── README_REACT.md
    ├── ESTRUCTURA_PROYECTO.md
    ├── GUIA_ESTRUCTURA.md
    ├── INSTRUCCIONES_DEPLOY.md
    └── INDICE_ARCHIVOS.md
```

---

## 🎯 Carpetas Importantes

### ✅ `src/` - Código Principal (ACTIVO)
**Esta es la carpeta que importa.** Contiene todo el código React actual.

### 📦 `html-prototype/` - Prototipo Anterior (REFERENCIA)
**Solo para referencia.** Puedes eliminarla si no la necesitas.

---

## 🚀 Trabajo Diario

### Archivos que SÍ editas:
- ✅ `src/pages/` - Páginas de la app
- ✅ `src/components/` - Componentes
- ✅ `src/utils/` - Funciones auxiliares
- ✅ `src/types/` - Tipos TypeScript

### Archivos que NO editas:
- ❌ `html-prototype/` - Solo referencia
- ❌ `_old/` - Versiones antiguas

---

## 📊 Comparación

| Carpeta | Estado | Uso |
|---------|--------|-----|
| `src/` | ✅ ACTIVO | Código principal React |
| `html-prototype/` | 📦 REFERENCIA | Solo para consulta |
| `_old/` | 🗑️ ANTIGUO | Versiones muy antiguas |

---

## 🗑️ ¿Puedo Eliminar `html-prototype/`?

**Sí, puedes eliminarla** si:
- ✅ Ya no necesitas el diseño HTML anterior
- ✅ El proyecto React funciona correctamente
- ✅ No necesitas comparar funcionalidades

**Comando para eliminar:**
```bash
Remove-Item -Recurse -Force html-prototype
```

---

## 📝 Notas

- El proyecto actual está en **React + TypeScript**
- Los archivos HTML antiguos están en `html-prototype/`
- La estructura está limpia y organizada
- No hay confusión entre código antiguo y nuevo

---

**Estructura actualizada: Diciembre 2024** ✅

