// Script compartido para mostrar el perfil en el sidebar
window.addEventListener('DOMContentLoaded', function() {
    const currentProfile = localStorage.getItem('userProfile') || 'pyme';
    const sidebarProfileBadge = document.getElementById('sidebarProfileBadge');
    const userCompanyName = document.getElementById('userCompanyName');
    const userEmailDisplay = document.getElementById('userEmailDisplay');
    
    const guestMode = localStorage.getItem('guestMode') === 'true';
    const walletAddress = localStorage.getItem('walletAddress');
    const userFullName = localStorage.getItem('userFullName');
    const userEmail = localStorage.getItem('userEmail');
    const userCompany = localStorage.getItem('userCompany');
    
    // Actualizar información del usuario
    if (guestMode) {
        userCompanyName.textContent = userCompany || userFullName || 'Usuario Invitado';
        userEmailDisplay.textContent = userEmail || 'Modo Exploración';
    } else if (walletAddress && walletAddress !== 'GUEST_MODE') {
        userCompanyName.textContent = userCompany || userFullName || 'Usuario';
        userEmailDisplay.textContent = userEmail || walletAddress.substring(0, 8) + '...' + walletAddress.substring(walletAddress.length - 4);
    } else {
        userCompanyName.textContent = 'Usuario';
        userEmailDisplay.textContent = 'Conecta tu wallet';
    }
    
    // Actualizar badge de perfil en sidebar
    if (sidebarProfileBadge) {
        if (currentProfile === 'pyme') {
            sidebarProfileBadge.innerHTML = `
                <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-500 text-white">
                    <span class="material-symbols-outlined text-[20px]">storefront</span>
                    <div class="flex-1">
                        <p class="text-xs font-semibold">MODO VENDEDOR</p>
                        <p class="text-xs opacity-90">PyME - Tokenizar Facturas</p>
                    </div>
                </div>
            `;
        } else {
            sidebarProfileBadge.innerHTML = `
                <div class="flex items-center gap-2 px-3 py-2 rounded-lg bg-green-600 text-white">
                    <span class="material-symbols-outlined text-[20px]">trending_up</span>
                    <div class="flex-1">
                        <p class="text-xs font-semibold">MODO INVERSOR</p>
                        <p class="text-xs opacity-90">Comprador - Invertir en Facturas</p>
                    </div>
                </div>
            `;
        }
    }
});

