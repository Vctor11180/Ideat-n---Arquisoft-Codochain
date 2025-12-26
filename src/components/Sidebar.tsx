import { Link, useNavigate } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';
import { Storage } from '../utils/storage';

interface SidebarProps {
  profile: 'vendedor' | 'comprador';
  currentPage: string;
}

export default function Sidebar({ profile, currentPage }: SidebarProps) {
  const navigate = useNavigate();
  const { setProfile } = useProfile();

  const handleLogout = () => {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
      Storage.clear();
      setProfile(null);
      navigate('/shared/login');
    }
  };

  const vendedorLinks = [
    { path: '/vendedor', label: 'Dashboard', icon: 'dashboard' },
    { path: '/vendedor/mis-facturas', label: 'Mis Facturas', icon: 'receipt_long' },
    { path: '/vendedor/tokenizar-factura', label: 'Tokenizar Factura', icon: 'upload' },
    { path: '/vendedor/billetera', label: 'Billetera', icon: 'account_balance_wallet' },
    { path: '/vendedor/ayuda', label: 'Ayuda', icon: 'help' },
  ];

  const compradorLinks = [
    { path: '/comprador', label: 'Dashboard', icon: 'dashboard' },
    { path: '/comprador/marketplace', label: 'Marketplace', icon: 'store' },
    { path: '/comprador/mis-inversiones', label: 'Mis Inversiones', icon: 'trending_up' },
    { path: '/comprador/billetera', label: 'Billetera', icon: 'account_balance_wallet' },
    { path: '/comprador/ayuda', label: 'Ayuda', icon: 'help' },
  ];

  const links = profile === 'vendedor' ? vendedorLinks : compradorLinks;
  const profileBadge = profile === 'vendedor' 
    ? { text: 'VENDEDOR', color: 'purple' }
    : { text: 'INVERSOR', color: 'blue' };

  return (
    <>
      <aside 
        id="mobileSidebar"
        className="hidden lg:flex w-64 flex-col border-r border-[#dbe0e6] bg-white dark:bg-[#1a202c] dark:border-[#2d3748] fixed lg:static inset-y-0 left-0 z-50"
      >
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 px-2 py-3 mb-4 pb-4 border-b border-[#dbe0e6] dark:border-[#2d3748]">
              <div className="size-10 flex items-center justify-center rounded-lg bg-primary text-white">
                <span className="material-symbols-outlined text-[24px]">account_balance</span>
              </div>
              <div className="flex flex-col flex-1">
                <h1 className="text-[#111418] dark:text-white text-base font-bold">CodoChain</h1>
                <div className={`flex items-center gap-2 px-3 py-2 rounded-lg bg-${profileBadge.color}-50 dark:bg-${profileBadge.color}-900/20 mt-1`}>
                  <span className={`material-symbols-outlined text-${profileBadge.color}-600 dark:text-${profileBadge.color}-400 text-[18px]`}>
                    {profile === 'vendedor' ? 'business_center' : 'trending_up'}
                  </span>
                  <span className={`text-xs font-bold text-${profileBadge.color}-600 dark:text-${profileBadge.color}-400`}>
                    {profileBadge.text}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              {links.map((link) => {
                const isActive = currentPage === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-[#617589] dark:text-gray-300'
                    }`}
                  >
                    <span className={`material-symbols-outlined ${isActive ? 'fill-1' : ''}`}>
                      {link.icon}
                    </span>
                    <span className="text-sm font-medium">{link.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#dbe0e6] dark:border-[#2d3748] pt-4">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer w-full"
            >
              <span className="material-symbols-outlined text-[#617589] dark:text-gray-400">logout</span>
              <span className="text-sm text-[#617589] dark:text-gray-400">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

