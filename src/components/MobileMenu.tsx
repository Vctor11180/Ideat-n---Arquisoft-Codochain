import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const sidebar = document.getElementById('mobileSidebar');
    const overlay = document.getElementById('mobileOverlay');
    
    if (sidebar) {
      if (isOpen) {
        sidebar.classList.add('mobile-open');
        document.body.style.overflow = 'hidden';
      } else {
        sidebar.classList.remove('mobile-open');
        document.body.style.overflow = '';
      }
    }
    
    if (overlay) {
      if (isOpen) {
        overlay.classList.add('active');
      } else {
        overlay.classList.remove('active');
      }
    }
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Solo mostrar en páginas con sidebar (no login ni selección)
  if (!location.pathname.includes('/vendedor') && !location.pathname.includes('/comprador')) {
    return null;
  }

  return (
    <>
      <div id="mobileOverlay" className="mobile-overlay" onClick={closeMenu}></div>
      <button
        id="mobileMenuButton"
        onClick={toggleMenu}
        className="lg:hidden fixed top-4 left-4 z-50 flex items-center justify-center size-10 rounded-lg bg-white dark:bg-[#1a202c] border border-[#dbe0e6] dark:border-[#2d3748] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shadow-lg"
        aria-label="Abrir menú"
      >
        <span className="material-symbols-outlined text-[#617589] dark:text-gray-400 text-[24px]">
          {isOpen ? 'close' : 'menu'}
        </span>
      </button>
    </>
  );
}

