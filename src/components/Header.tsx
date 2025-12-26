import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProfile } from '../context/ProfileContext';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBackButton?: boolean;
  backPath?: string;
}

export default function Header({ title, subtitle, showBackButton, backPath }: HeaderProps) {
  const { profile } = useProfile();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    const html = document.documentElement;
    if (html.classList.contains('dark')) {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setDarkMode(false);
    } else {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setDarkMode(true);
    }
  };

  return (
    <header className="border-b border-[#dbe0e6] dark:border-[#2d3748] bg-white dark:bg-[#1a202c] sticky top-0 z-10">
      <div className="flex items-center justify-between px-4 lg:px-6 py-4">
        <div className="flex items-center gap-3">
          {showBackButton && backPath && (
            <Link
              to={backPath}
              className="flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px] text-[#617589] dark:text-gray-400">
                arrow_back
              </span>
              <span className="text-sm text-[#617589] dark:text-gray-400 hidden sm:inline">Volver</span>
            </Link>
          )}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-[#111418] dark:text-white">{title}</h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-[#617589] dark:text-gray-400">{subtitle}</p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="size-10 flex items-center justify-center rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Cambiar tema"
          >
            <span className="material-symbols-outlined text-[#617589] dark:text-gray-400">
              {darkMode ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
          {profile && (
            <Link
              to="/shared/seleccion-perfil"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                profile === 'vendedor'
                  ? 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/30'
                  : 'bg-blue-50 dark:bg-blue-900/20 text-primary hover:bg-blue-100 dark:hover:bg-blue-900/30'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
              <span className="text-sm font-medium hidden sm:inline">Cambiar Perfil</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

