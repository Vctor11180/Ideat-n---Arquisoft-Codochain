// CodoChain - Menú Móvil
// =======================

function initMobileMenu() {
    // Solo inicializar si estamos en una página con sidebar
    const sidebar = document.querySelector('aside');
    if (!sidebar) return;
    
    // Agregar ID al sidebar si no lo tiene
    if (!sidebar.id) {
        sidebar.id = 'mobileSidebar';
    }
    
    // Crear botón hamburguesa si no existe
    if (!document.getElementById('mobileMenuButton')) {
        const header = document.querySelector('header');
        if (header) {
            const headerContent = header.querySelector('.flex.items-center.justify-between');
            if (headerContent) {
                // Verificar si ya hay un botón de menú
                const existingButton = headerContent.querySelector('#mobileMenuButton');
                if (!existingButton) {
                    const menuButton = document.createElement('button');
                    menuButton.id = 'mobileMenuButton';
                    menuButton.className = 'lg:hidden flex items-center justify-center size-10 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors';
                    menuButton.innerHTML = '<span class="material-symbols-outlined text-[#617589] dark:text-gray-400 text-[24px]">menu</span>';
                    menuButton.onclick = toggleMobileMenu;
                    menuButton.setAttribute('aria-label', 'Abrir menú');
                    headerContent.insertBefore(menuButton, headerContent.firstChild);
                }
            }
        }
    }
    
    // Crear overlay si no existe (solo si no está en el HTML)
    if (!document.getElementById('mobileOverlay')) {
        const overlay = document.createElement('div');
        overlay.id = 'mobileOverlay';
        overlay.className = 'mobile-overlay';
        overlay.onclick = closeMobileMenu;
        overlay.setAttribute('aria-label', 'Cerrar menú');
        document.body.insertBefore(overlay, document.body.firstChild);
    }
}

function toggleMobileMenu() {
    const sidebar = document.getElementById('mobileSidebar');
    const overlay = document.getElementById('mobileOverlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('mobile-open');
        overlay.classList.toggle('active');
        
        // Prevenir scroll del body cuando el menú está abierto
        if (sidebar.classList.contains('mobile-open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

function closeMobileMenu() {
    const sidebar = document.getElementById('mobileSidebar');
    const overlay = document.getElementById('mobileOverlay');
    
    if (sidebar && overlay) {
        sidebar.classList.remove('mobile-open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Cerrar menú al hacer clic en un enlace
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    
    // Cerrar menú al hacer clic en enlaces del sidebar
    const sidebarLinks = document.querySelectorAll('aside a');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Solo cerrar en móvil
            if (window.innerWidth < 1024) {
                closeMobileMenu();
            }
        });
    });
    
    // Cerrar menú al redimensionar ventana (si pasa de móvil a desktop)
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 1024) {
            closeMobileMenu();
        }
    });
});

// Mejorar carga de fuentes
function loadFonts() {
    if ('fonts' in document) {
        const inter = new FontFace('Inter', 'url(https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff2)');
        
        inter.load().then(function(loadedFont) {
            document.fonts.add(loadedFont);
            document.documentElement.classList.add('fonts-loaded');
        }).catch(function(error) {
            console.log('Error cargando fuente:', error);
            // Usar fallback
            document.documentElement.classList.add('fonts-loaded');
        });
    } else {
        // Fallback para navegadores antiguos
        document.documentElement.classList.add('fonts-loaded');
    }
}

// Cargar fuentes cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadFonts);
} else {
    loadFonts();
}

