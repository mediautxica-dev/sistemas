import React from 'react';
import logo from '../assets/logo-loader.jpg';

const Loader = () => {
  return (
    <div className="flex-col gap-4 w-full flex items-center justify-center py-8">
      <div className="relative w-28 h-28 flex items-center justify-center">
        {/* Spinning border */}
        <div className="absolute inset-0 border-4 border-slate-200 dark:border-slate-800 border-t-secondary border-b-secondary dark:border-t-secondary dark:border-b-secondary rounded-full animate-spin shadow-lg opacity-80"></div>
        
        {/* Inner Coat of Arms Logo */}
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-inner overflow-hidden border border-slate-100">
          <img 
            src={logo} 
            alt="Carregando..." 
            className="w-16 h-16 object-contain animate-pulse" 
          />
        </div>
      </div>
    </div>
  );
}

export default Loader;
