import { useNavigate } from 'react-router-dom';
import { useProfile } from '../../context/ProfileContext';

export default function SeleccionPerfil() {
  const navigate = useNavigate();
  const { setProfile, profile: currentProfile } = useProfile();

  const selectProfile = (profileType: 'vendedor' | 'comprador') => {
    setProfile(profileType);
    navigate(`/${profileType}`);
  };

  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-[#111418] dark:text-white antialiased">
      <div className="flex min-h-screen w-full items-center justify-center p-4 lg:p-6">
        <div className="w-full max-w-6xl">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-white">
                <span className="material-symbols-outlined text-[28px]">account_balance</span>
              </div>
              <h1 className="text-4xl font-bold text-[#111418] dark:text-white">CodoChain</h1>
            </div>
            <h2 className="text-2xl font-bold text-[#111418] dark:text-white mb-3">
              ¿Cómo quieres usar CodoChain?
            </h2>
            <p className="text-[#617589] dark:text-gray-400 text-lg">
              Selecciona tu perfil para comenzar
            </p>
            {currentProfile && (
              <div className="mt-4 max-w-md mx-auto bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  <span className="material-symbols-outlined text-[16px] align-middle">info</span>
                  Ya tienes una sesión activa. Puedes cambiar de perfil seleccionando uno nuevo.
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* Vendedor Card */}
            <div
              onClick={() => selectProfile('vendedor')}
              className="group cursor-pointer bg-white dark:bg-surface-dark rounded-2xl border-2 border-[#dbe0e6] dark:border-[#2a3b4d] hover:border-primary dark:hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="size-20 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="material-symbols-outlined text-white text-[48px]">business_center</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-3">
                    Soy Vendedor (PyME)
                  </h3>
                  <p className="text-[#617589] dark:text-gray-400 mb-6 leading-relaxed">
                    Quiero tokenizar mis facturas y obtener liquidez inmediata
                  </p>
                  <div className="space-y-3 text-left mb-6">
                    {['Tokeniza facturas en minutos', 'Obtén liquidez inmediata', 'Gestiona tu flujo de caja', 'Sin burocracia bancaria'].map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-fintech-green text-[20px]">check_circle</span>
                        <span className="text-sm text-[#617589] dark:text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full h-12 bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-lg font-bold transition-all duration-300 group-hover:shadow-lg">
                    Continuar como Vendedor
                  </button>
                </div>
              </div>
              <div className="h-2 bg-gradient-to-r from-purple-500 to-purple-600"></div>
            </div>

            {/* Comprador Card */}
            <div
              onClick={() => selectProfile('comprador')}
              className="group cursor-pointer bg-white dark:bg-surface-dark rounded-2xl border-2 border-[#dbe0e6] dark:border-[#2a3b4d] hover:border-primary dark:hover:border-primary transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex items-center justify-center mb-6">
                  <div className="size-20 rounded-2xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <span className="material-symbols-outlined text-white text-[48px]">trending_up</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-[#111418] dark:text-white mb-3">
                    Soy Comprador (Inversor)
                  </h3>
                  <p className="text-[#617589] dark:text-gray-400 mb-6 leading-relaxed">
                    Quiero invertir en facturas tokenizadas y generar rendimientos
                  </p>
                  <div className="space-y-3 text-left mb-6">
                    {['Invierte desde $1 USD', 'Rendimientos del 4-15%', 'Activos respaldados (RWA)', 'Diversifica tu portafolio'].map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-fintech-green text-[20px]">check_circle</span>
                        <span className="text-sm text-[#617589] dark:text-gray-400">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full h-12 bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-bold transition-all duration-300 group-hover:shadow-lg">
                    Continuar como Comprador
                  </button>
                </div>
              </div>
              <div className="h-2 bg-gradient-to-r from-primary to-blue-600"></div>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-[#617589] dark:text-gray-400 mb-3">
              ¿No estás seguro?{' '}
              <button
                onClick={() => navigate('/shared/login')}
                className="text-primary hover:underline font-medium"
              >
                Explorar como invitado
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

