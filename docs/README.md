# CodoChain - Marketplace de Factoring Tokenizado

**Plataforma construida sobre Stellar/Soroban para tokenizar facturas y democratizar el acceso al factoring en LATAM**

---

## 🎯 Descripción del Proyecto

CodoChain es una plataforma descentralizada que permite a las PyMEs tokenizar sus facturas por cobrar y venderlas a inversores globales, obteniendo liquidez inmediata mientras que los inversores acceden a instrumentos de inversión respaldados por activos reales (RWA).

**Slogan**: *"Codo a codo, liquidez global"*

---

## 📁 Estructura del Proyecto

```
CodoChain/
├── assets/
│   ├── js/
│   │   └── utils.js          # Utilidades compartidas (formateo, wallet, datos mock)
│   └── css/                   # (futuro) Estilos compartidos
│
├── shared/                    # Páginas compartidas entre ambos perfiles
│   ├── login.html            # Página de ingreso principal
│   ├── seleccion-perfil.html # Selección entre Vendedor o Comprador
│   ├── billetera.html        # Gestión de wallet Stellar
│   └── ayuda.html            # Documentación y soporte
│
├── vendedor/                  # Flujo completo para PyMEs (Vendedores)
│   ├── index.html            # Dashboard del vendedor
│   ├── tokenizar-factura.html # Formulario para tokenizar facturas
│   └── mis-facturas.html     # (pendiente) Historial de facturas
│
├── comprador/                 # Flujo completo para Inversores (Compradores)
│   ├── index.html            # Dashboard del inversor
│   ├── marketplace.html      # Explorar y comprar facturas tokenizadas
│   └── mis-inversiones.html  # (pendiente) Portafolio de inversiones
│
├── INFORMACION.txt           # Documentación del modelo de negocio
└── README.md                 # Este archivo
```

---

## 🚀 Flujo de Usuario

### **Para Vendedores (PyMEs)**

1. **Login** → Conectar wallet Stellar o modo invitado
2. **Selección de Perfil** → Elegir "Soy Vendedor (PyME)"
3. **Dashboard Vendedor** → Ver estadísticas de facturas
4. **Tokenizar Factura**:
   - Subir factura (PDF/imagen)
   - Completar detalles (monto, vencimiento, cliente)
   - Establecer tasa de descuento (3-15%)
   - Ver proyección de ganancias
   - Confirmar tokenización
5. **Gestionar Facturas** → Ver estado y financiamiento

### **Para Compradores (Inversores)**

1. **Login** → Conectar wallet Stellar o modo invitado
2. **Selección de Perfil** → Elegir "Soy Comprador (Inversor)"
3. **Dashboard Inversor** → Ver portafolio y rendimientos
4. **Marketplace**:
   - Explorar facturas disponibles
   - Filtrar por rating, plazo, ROI
   - Ver detalles completos de cada factura
   - Calcular retorno de inversión
   - Invertir desde $1 USD
5. **Mis Inversiones** → Seguimiento de inversiones activas

---

## 🛠️ Tecnologías Utilizadas

### **Frontend**
- **HTML5** + **Tailwind CSS** (vía CDN)
- **JavaScript Vanilla** (modular y eficiente)
- **Material Symbols** (iconografía)
- **Responsive Design** (mobile-first)

### **Blockchain** (✅ Integrado)
- **Stellar SDK** (`@stellar/stellar-sdk`) - Instalado y configurado
- **Stellar Blockchain** - Servicios para transacciones
- **Freighter Wallet** - Integración completa para conexión y firma
- **USDC nativo** - Configurado para testnet y mainnet
- **Soroban Smart Contracts** - Documentación y estructura lista (Rust)

### **Backend** (Planificado)
- **Supabase** o **Appwrite** para metadata
- **PostgreSQL** para datos off-chain
- **Stellar Anchors** para on/off ramps

---

## 🎨 Características Principales

### ✅ **Implementado**

- [x] Sistema de doble perfil (Vendedor/Comprador)
- [x] Dashboard específico para cada perfil
- [x] Formulario completo de tokenización de facturas
- [x] Marketplace interactivo con modales
- [x] Calculadora de ROI en tiempo real
- [x] Diseño responsive y dark mode
- [x] Datos mock para demostración
- [x] **Integración completa con Freighter Wallet**
- [x] **Stellar SDK instalado y configurado**
- [x] **Servicios de Stellar para transacciones**
- [x] **Balances reales desde blockchain (XLM y USDC)**
- [x] **Documentación completa de integración**
- [x] **Estructura para Smart Contracts Soroban**

### 🚧 **En Desarrollo**

- [ ] Backend API para operaciones completas
- [ ] Smart contracts Soroban desplegados
- [ ] Tokenización real con cuenta issuer
- [ ] Sistema de validación KYC (opcional)
- [ ] Historial completo de transacciones
- [ ] Sistema de ratings automatizado
- [ ] Notificaciones en tiempo real

### 💡 **Futuro**

- [ ] Integración con Anchors de LATAM
- [ ] Sistema de cesión de derechos digital
- [ ] Dashboard de analytics avanzado
- [ ] API REST para integraciones
- [ ] Mobile app (React Native)

---

## 📊 Modelo de Negocio

### **Ejemplo de Distribución (Factura de $1,000 USD a 90 días)**

| Rol | Función | Ingreso | Momento |
|-----|---------|---------|---------|
| **PyME (Vendedor)** | Vende factura | $940 USD (neto) | Inmediato |
| **Inversor** | Compra tokens | +$40 USD (4% ROI) | Al vencimiento |
| **Plataforma** | Infraestructura | $10 USD (1%) | Inmediato |
| **Anchor/Legal** | Validación | $10 USD (1%) | Inmediato |

**Total**: 6% de costo para la PyME vs. 15-25% del factoring tradicional ✅

---

## 🚀 Cómo Ejecutar

### **Modo Local (Simple)**

```bash
# 1. Clonar repositorio
git clone https://github.com/tu-usuario/CodoChain.git
cd CodoChain

# 2. Abrir con un servidor local (Python)
python -m http.server 8000

# 3. Abrir en navegador
http://localhost:8000/shared/login.html
```

### **Modo Desarrollo (Live Server)**

1. Instalar extensión "Live Server" en VS Code
2. Click derecho en `shared/login.html`
3. Seleccionar "Open with Live Server"

### **Deploy en Vercel**

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Deploy
vercel

# 3. Deploy a producción
vercel --prod
```

---

## 🌟 Por Qué Stellar

1. **Asset Issuance Nativo**: ✅ Implementado - Crear tokens RWA sin contratos complejos
2. **Costos Mínimos**: $0.00001 XLM por transacción
3. **Soroban**: ✅ Documentado - Smart contracts para automatización
4. **USDC Nativo**: ✅ Configurado - Protección contra devaluación
5. **Velocidad**: Confirmación en 3-5 segundos
6. **Anchors LATAM**: Infraestructura de on/off ramps

### Integración Implementada

- ✅ **Stellar SDK**: Servicios completos para transacciones
- ✅ **Freighter Wallet**: Conexión y firma de transacciones
- ✅ **Balances Reales**: Consulta de XLM y USDC desde blockchain
- ✅ **Estructura para Tokenización**: Lista para integración completa
- ✅ **Documentación Soroban**: Guía completa de smart contracts

Ver `src/docs/` para documentación detallada.

---

## 📝 Roadmap de la Ideatón

### **Semana 1** (24-31 Diciembre)

- [x] Estructurar proyecto en carpetas (vendedor/comprador)
- [x] Crear dashboards específicos
- [x] Implementar formulario de tokenización
- [x] Crear marketplace interactivo
- [x] **Instalar y configurar Stellar SDK**
- [x] **Crear servicios de integración con Stellar**
- [x] **Integrar Freighter Wallet completamente**
- [x] **Implementar balances reales desde blockchain**
- [x] **Documentar integración con Soroban**
- [x] **Preparar documentación técnica completa**
- [ ] Desarrollar smart contract básico en Rust (opcional)
- [ ] Crear video pitch (5 minutos)
- [ ] Deploy en Vercel

### **Pitch Final** (5 Enero 2025)

- Presentación en vivo
- Demo del prototipo funcional
- Explicación del modelo de negocio
- Impacto en LATAM

---

## 🎥 Video Demo

**Pendiente**: Link a YouTube cuando esté listo

**Contenido del video**:
1. El problema de liquidez en PyMEs
2. Demo del flujo de vendedor (tokenizar factura)
3. Demo del flujo de comprador (invertir)
4. Por qué Stellar es clave
5. Modelo de negocio e impacto

---

## 👥 Equipo

**Desarrollador Principal**: [Tu Nombre]  
**Hackathon**: Ideatón Fin de Año - Powered by Stellar  
**Track**: Producto / Soluciones en Stellar  
**Fecha**: Diciembre 2024

---

## 📞 Contacto

- **GitHub**: [tu-usuario]
- **Email**: contacto@codochain.com
- **Twitter/X**: @codochain
- **Discord**: [Link a servidor]

---

## 📄 Licencia

MIT License - Ver archivo `LICENSE` para más detalles

---

## 🙏 Agradecimientos

- **Stellar Development Foundation** por la infraestructura blockchain
- **Freighter Wallet** por la integración de wallets
- **Comunidad Stellar Chile** por el apoyo
- **Tellus Coop** por organizar la ideatón

---

**¿Preguntas?** Abre un issue o contacta al equipo ✨

