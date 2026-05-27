import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, ClipboardList, Settings, Users, LogOut } from 'lucide-react';
import { useAuth as useAuthHook } from '../contexts/AuthContext';
import logo from '../assets/logo-loader.jpg';

export const Sidebar: React.FC = () => {
  const { logout, user } = useAuthHook();

  const menuItems = [
    { name: 'Início', path: '/inicio', icon: Home },
    { name: 'Inscrições', path: '/hospedagens-inscricoes', icon: ClipboardList },
    { name: 'Configurações', path: '/hospedagens-configuracoes', icon: Settings },
  ];

  // Only show Users to admins
  const isAdmin = user?.acessos?.includes('admin') || user?.acessos?.includes('usuarios') || true;
  if (isAdmin) {
    menuItems.push({ name: 'Usuários', path: '/usuarios', icon: Users });
  }

  return (
    <nav 
      className="fixed left-5 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center p-2 rounded-full border border-white/20 dark:border-slate-700/50 backdrop-blur-xl bg-[rgba(0,122,255,0.35)] dark:bg-[rgba(11,28,46,0.6)] w-[4.5rem]"
      style={{ 
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.08), inset 2px 2px 5px -2px rgba(255, 255, 255, 0.5), inset -2px -2px 5px 2px rgba(255, 255, 255, 0.3), inset 0 -2px 0 rgba(255, 255, 255, 0.2)' 
      }}
    >
      {/* Top Logo */}
      <div className="mb-4 mt-1">
        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg overflow-hidden p-1 border border-white/80">
          <img 
            src={logo} 
            alt="Logo Conventinho" 
            className="w-full h-full object-contain"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 w-full">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            title={item.name}
            className={({ isActive }) => `
              flex flex-col items-center justify-center py-3 px-1 rounded-full text-[rgba(255,255,255,0.9)] 
              transition-all duration-300 w-full
              hover:bg-[rgba(255,255,255,0.25)] hover:text-white hover:-translate-y-1
              active:scale-95
              ${isActive ? 'bg-[rgba(255,255,255,0.85)] text-blue-600 shadow-md' : ''}
            `}
            style={({ isActive }) => 
              isActive 
                ? { boxShadow: 'inset 2px 2px 4px rgba(255, 255, 255, 0.8), inset -2px -2px 4px rgba(0, 0, 0, 0.05), 0 4px 10px rgba(0,0,0,0.1)' }
                : { boxShadow: 'inset 2px 2px 5px -2px rgba(255, 255, 255, 0.3), inset -2px -1px 5px 0 rgba(255, 255, 255, 0.2)' }
            }
          >
            <item.icon className="w-5 h-5 shrink-0 mb-1" strokeWidth={2} />
            <span className="text-[9px] tracking-wide font-medium text-center w-full truncate px-1">
              {item.name}
            </span>
          </NavLink>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1 min-h-[1.5rem]"></div>

      {/* Logout Button */}
      <button
        onClick={logout}
        title="Sair"
        className="flex flex-col items-center justify-center py-3 px-1 rounded-full text-[rgba(255,255,255,0.9)] 
          transition-all duration-300 w-full mb-1
          hover:bg-red-500/80 hover:text-white hover:-translate-y-1 active:scale-95"
        style={{ 
          boxShadow: 'inset 2px 2px 5px -2px rgba(255, 255, 255, 0.3), inset -2px -1px 5px 0 rgba(255, 255, 255, 0.2)' 
        }}
      >
        <LogOut className="w-5 h-5 shrink-0 mb-1" strokeWidth={2} />
        <span className="text-[9px] tracking-wide font-medium text-center">Sair</span>
      </button>
    </nav>
  );
};
export default Sidebar;
