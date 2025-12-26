// CodoChain - Utilidades Compartidas
// =================================================================

// Verificar autenticación
function checkAuth() {
    const walletAddress = localStorage.getItem('walletAddress');
    if (!walletAddress || walletAddress === '') {
        window.location.href = '../shared/login.html';
        return false;
    }
    return true;
}

// Obtener perfil de usuario
function getUserProfile() {
    return localStorage.getItem('userProfile') || null;
}

// Verificar que el perfil coincida con la página actual
function verifyProfile(expectedProfile) {
    const currentProfile = getUserProfile();
    
    // Determinar la ruta base según la ubicación actual
    let basePath = '';
    const currentPath = window.location.pathname;
    
    if (currentPath.includes('/vendedor/') || currentPath.includes('/comprador/')) {
        basePath = '../';
    } else if (currentPath.includes('/shared/')) {
        basePath = '../';
    } else {
        basePath = '';
    }
    
    // Si no hay perfil, redirigir a selección
    if (!currentProfile) {
        window.location.href = basePath + 'shared/seleccion-perfil.html';
        return false;
    }
    
    // Si el perfil no coincide, redirigir al dashboard correcto
    if (currentProfile !== expectedProfile) {
        if (currentProfile === 'vendedor') {
            window.location.href = basePath + 'vendedor/index.html';
        } else if (currentProfile === 'comprador') {
            window.location.href = basePath + 'comprador/index.html';
        }
        return false;
    }
    
    return true;
}

// Cambiar perfil de usuario
function changeProfile(newProfile) {
    localStorage.setItem('userProfile', newProfile);
    if (newProfile === 'vendedor') {
        window.location.href = '../vendedor/index.html';
    } else {
        window.location.href = '../comprador/index.html';
    }
}

// Mostrar indicador de perfil en el sidebar
function displayProfileBadge() {
    const profile = getUserProfile();
    const badgeElement = document.getElementById('profileBadge');
    
    if (badgeElement) {
        if (profile === 'vendedor') {
            badgeElement.innerHTML = `
                <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                    <span class="material-symbols-outlined text-purple-600 dark:text-purple-400 text-[18px]">business_center</span>
                    <span class="text-xs font-bold text-purple-600 dark:text-purple-400">VENDEDOR</span>
                </div>
            `;
        } else if (profile === 'comprador') {
            badgeElement.innerHTML = `
                <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                    <span class="material-symbols-outlined text-primary text-[18px]">trending_up</span>
                    <span class="text-xs font-bold text-primary">INVERSOR</span>
                </div>
            `;
        } else {
            badgeElement.innerHTML = `
                <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-800">
                    <span class="text-xs text-[#617589] dark:text-gray-400">Sin perfil</span>
                </div>
            `;
        }
    }
}

// Formatear moneda
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-BO', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(amount);
}

// Formatear fecha
function formatDate(date) {
    return new Intl.DateTimeFormat('es-BO', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Calcular días restantes
function daysUntil(targetDate) {
    const now = new Date();
    const target = new Date(targetDate);
    const diffTime = target - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Generar ID único
function generateId() {
    return 'INV-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Obtener dirección de wallet (formato corto)
function getShortAddress(address) {
    if (!address || address === 'GUEST_MODE') return 'Invitado';
    return address.substring(0, 6) + '...' + address.substring(address.length - 4);
}

// Conectar wallet Stellar
async function connectWallet() {
    try {
        if (typeof window.freighterApi !== 'undefined') {
            const isConnected = await window.freighterApi.isConnected();
            if (!isConnected) {
                await window.freighterApi.connect();
            }
            const publicKey = await window.freighterApi.getPublicKey();
            console.log('Wallet conectada:', publicKey);
            
            localStorage.setItem('walletAddress', publicKey);
            localStorage.setItem('guestMode', 'false');
            
            return publicKey;
        } else {
            alert('Por favor, instala Freighter Wallet para continuar.\nhttps://freighter.app');
            return null;
        }
    } catch (error) {
        console.error('Error conectando wallet:', error);
        alert('Error al conectar la wallet. Por favor, intenta nuevamente.');
        return null;
    }
}

// Desconectar (logout)
function logout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        localStorage.clear();
        
        // Determinar la ruta base según la ubicación actual
        let basePath = '';
        const currentPath = window.location.pathname;
        
        if (currentPath.includes('/vendedor/') || currentPath.includes('/comprador/')) {
            basePath = '../';
        } else if (currentPath.includes('/shared/')) {
            basePath = '';
        } else {
            basePath = '';
        }
        
        window.location.href = basePath + 'shared/login.html';
    }
}

// Generar datos de ejemplo para modo invitado
function generateRandomData() {
    const names = ['María González', 'Carlos Rodríguez', 'Ana Martínez', 'Luis Fernández', 'Sofia López'];
    const companies = ['TechStart SRL', 'Comercial Andina', 'InnovaBolivia', 'Servicios Globales', 'Distribuidora La Paz'];
    const countries = ['Bolivia', 'Chile', 'Argentina', 'Perú', 'Colombia'];
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    const randomCompany = companies[Math.floor(Math.random() * companies.length)];
    const randomCountry = countries[Math.floor(Math.random() * countries.length)];
    
    return {
        name: randomName,
        company: randomCompany,
        country: randomCountry,
        email: randomName.toLowerCase().replace(' ', '.') + '@' + randomCompany.toLowerCase().replace(' ', '') + '.com'
    };
}

// Smooth page transitions
function navigateTo(url) {
    document.body.classList.add('page-transitioning');
    setTimeout(() => {
        window.location.href = url;
    }, 150);
}

// Dark mode toggle
function toggleDarkMode() {
    const html = document.documentElement;
    const isDark = html.classList.contains('dark');
    
    if (isDark) {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    } else {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    }
}

// Initialize theme on page load
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
    }
}

// Call initTheme when DOM loads
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', initTheme);
}

// Datos de ejemplo - Facturas disponibles en marketplace
const mockInvoices = [
    {
        id: 'INV-001',
        company: 'TechStart SRL',
        amount: 10000,
        discount: 4,
        priceToSell: 9600,
        daysToMaturity: 90,
        dueDate: '2025-03-24',
        rating: 'A',
        description: 'Factura por servicios de desarrollo de software',
        buyer: 'Corporación Minera SA',
        status: 'available'
    },
    {
        id: 'INV-002',
        company: 'Comercial Andina',
        amount: 5000,
        discount: 5,
        priceToSell: 4750,
        daysToMaturity: 60,
        dueDate: '2025-02-22',
        rating: 'A+',
        description: 'Venta de equipamiento industrial',
        buyer: 'Industrias del Norte',
        status: 'available'
    },
    {
        id: 'INV-003',
        company: 'InnovaBolivia',
        amount: 15000,
        discount: 6,
        priceToSell: 14100,
        daysToMaturity: 120,
        dueDate: '2025-04-23',
        rating: 'B+',
        description: 'Consultoría empresarial Q4 2024',
        buyer: 'Banco Nacional',
        status: 'available'
    },
    {
        id: 'INV-004',
        company: 'Distribuidora La Paz',
        amount: 8000,
        discount: 4.5,
        priceToSell: 7640,
        daysToMaturity: 75,
        dueDate: '2025-03-09',
        rating: 'A',
        description: 'Distribución de productos alimenticios',
        buyer: 'Supermercados Unidos',
        status: 'available'
    },
    {
        id: 'INV-005',
        company: 'Servicios Globales',
        amount: 12000,
        discount: 7,
        priceToSell: 11160,
        daysToMaturity: 90,
        dueDate: '2025-03-24',
        rating: 'B',
        description: 'Servicios de mantenimiento industrial',
        buyer: 'Petrolera Boliviana',
        status: 'available'
    }
];

// Obtener facturas disponibles
function getAvailableInvoices() {
    return mockInvoices.filter(inv => inv.status === 'available');
}

// Obtener factura por ID
function getInvoiceById(id) {
    return mockInvoices.find(inv => inv.id === id);
}

// Calcular retorno de inversión
function calculateROI(amount, discount) {
    const investment = amount * (1 - discount / 100);
    const profit = amount - investment;
    const roi = (profit / investment) * 100;
    return roi.toFixed(2);
}

